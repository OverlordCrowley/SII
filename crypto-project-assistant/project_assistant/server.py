"""Локальный интерфейс и серверный автосбор данных; Python stdlib."""

from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
from urllib.parse import urlsplit
import webbrowser

from .assistant import ProjectAssistant, markdown_report, parse_profile
from .knowledge import ROOT
from .local_ai import CONFIG_PATH, DEFAULTS, LocalAI, LocalAIError, load_config, save_config
from .research import CoinResearch, ResearchError


def make_server(port=8765, local_ai_path=CONFIG_PATH):
    if type(port) is not int or not 0 <= port <= 65535:
        raise ValueError('Порт должен быть целым числом от 0 до 65535')
    assistant = ProjectAssistant()
    research = CoinResearch(assistant.criteria)

    class Handler(BaseHTTPRequestHandler):
        def respond(self, status, body, kind="application/json; charset=utf-8"):
            if not isinstance(body, bytes):
                body = json.dumps(body, ensure_ascii=False, allow_nan=False).encode("utf-8")
            self.send_response(status)
            self.send_header("Content-Type", kind)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Content-Security-Policy", "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; img-src 'self' data:")
            try:
                self.end_headers()
                self.wfile.write(body)
            except (BrokenPipeError, ConnectionResetError):
                pass  # The browser closed or cancelled this request.

        def do_GET(self):
            path = urlsplit(self.path).path
            pages = {"/": ("index.html", "text/html"), "/chat": ("chat.html", "text/html"),
                     "/chat.css": ("chat.css", "text/css"), "/chat.js": ("chat.js", "text/javascript")}
            if path in pages:
                filename, kind = pages[path]
                self.respond(200, (ROOT / "web" / filename).read_bytes(), kind + "; charset=utf-8")
            elif path == "/api/schema":
                self.respond(200, {**assistant.knowledge, "frames": assistant.frames.frames,
                                   "network": {"nodes": assistant.network.nodes, "edges": assistant.network.edges}})
            elif path == "/api/local-ai/config":
                try:
                    self.respond(200, {"config": load_config(local_ai_path), "error": ""})
                except (ValueError, OSError) as error:
                    self.respond(200, {"config": DEFAULTS, "error": str(error)})
            elif path.startswith("/api/examples/") and path.rsplit("/", 1)[-1] in {"ready", "risky", "incomplete"}:
                name = path.rsplit("/", 1)[-1]
                self.respond(200, json.loads((ROOT / f"examples/{name}.json").read_text(encoding="utf-8")))
            else:
                self.respond(404, {"error": "Страница не найдена"})

        def do_POST(self):
            if self.path not in {"/api/analyze", "/api/research", "/api/local-ai/config", "/api/local-ai/check", "/api/local-ai/explain", "/api/local-ai/chat"}:
                self.respond(404, {"error": "Неизвестная команда"})
                return
            local_origins = {None, f"http://127.0.0.1:{self.server.server_port}", f"http://localhost:{self.server.server_port}"}
            if self.headers.get("Origin") not in local_origins:
                self.respond(403, {"error": "Запрос должен исходить из локального интерфейса"})
                return
            try:
                length = int(self.headers.get("Content-Length", "0"))
                if not 0 < length <= 262144:
                    raise ValueError("Размер запроса должен быть от 1 байта до 256 КБ")
                if self.headers.get("Content-Type", "").split(";")[0] != "application/json":
                    raise ValueError("Требуется JSON")
                data = parse_profile(self.rfile.read(length).decode("utf-8"))
                if self.path == "/api/research":
                    if not isinstance(data, dict) or set(data) - {"query", "coin_id"}:
                        raise ValueError("Ожидается название монеты или её идентификатор.")
                    collected = research.lookup(data.get('query', ''), data.get('coin_id', ''))
                    if 'choices' in collected:
                        self.respond(200, collected)
                    else:
                        result = assistant.analyze(collected['profile'])
                        self.respond(200, {**result, "markdown": markdown_report(result),
                                           "lookup": {"notices": collected['notices'], "coin_id": collected['coin_id'],
                                                      "research": collected.get('research', {})}})
                    return
                if self.path == "/api/local-ai/config":
                    self.respond(200, {"config": save_config(data, local_ai_path)})
                    return
                if self.path == "/api/local-ai/check":
                    self.respond(200, LocalAI(data).check())
                    return
                if self.path in {"/api/local-ai/explain", "/api/local-ai/chat"}:
                    allowed = {"project", "question", "history"} if self.path.endswith("/chat") else {"project", "question"}
                    if not isinstance(data, dict) or set(data) - allowed:
                        raise ValueError("Ожидается проект и вопрос локальной ИИ")
                    config = load_config(local_ai_path)
                    if not config["enabled"]:
                        raise ValueError("Включите локальную ИИ в настройках")
                    result = assistant.analyze(data.get("project"))
                    client = LocalAI(config)
                    result["local_ai"] = (client.chat(result, data.get("question", ""), data.get("history"))
                                          if self.path.endswith("/chat") else client.explain(result, data.get("question", "")))
                    self.respond(200, {**result, "markdown": markdown_report(result)})
                    return
                result = assistant.analyze(data)
                self.respond(200, {**result, "markdown": markdown_report(result)})
            except LocalAIError as error:
                self.respond(503, {"error": str(error)})
            except ResearchError as error:
                self.respond(502, {"error": str(error)})
            except (ValueError, UnicodeError, OSError) as error:
                self.respond(400, {"error": str(error)})

        def log_message(self, format, *args):
            pass

    return ThreadingHTTPServer(("127.0.0.1", port), Handler)


def serve(port=8765, open_browser=True):
    server = make_server(port)
    try:
        from .local_ai_runtime import local_ai_runtime
        with local_ai_runtime():
            address = f"http://127.0.0.1:{server.server_port}"
            print(f"ИИ-помощник запущен: {address}", flush=True)
            print("Для завершения нажмите Ctrl+C в этом окне.", flush=True)
            if open_browser:
                webbrowser.open(address)
            server.serve_forever()
    except KeyboardInterrupt:
        print("\nСервер остановлен.")
    finally:
        server.server_close()
