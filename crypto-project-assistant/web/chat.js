'use strict';
const $ = id => document.getElementById(id);
const storageKey = 'cryptoscope-chats-v1';
let chats = [], activeId = '', operation = null, configReady = false, saveTimer;
let config = {enabled: false, base_url: 'http://127.0.0.1:8081', model: '', timeout: 120};

function node(tag, text, className) {
  const value = document.createElement(tag);
  if (text !== undefined) value.textContent = text;
  if (className) value.className = className;
  return value;
}
function currentChat() { return chats.find(chat => chat.id === activeId); }
function showError(message = '') { $('chat-error').textContent = message; $('chat-error').hidden = !message; }
async function request(path, body, signal, timeout = 15000) {
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (signal?.aborted) abort(); else signal?.addEventListener('abort', abort, {once: true});
  let expired = false;
  const timer = setTimeout(() => { expired = true; controller.abort(); }, timeout);
  try {
    const response = await fetch(path, {signal: controller.signal, ...(body === undefined ? {} : {
      method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body),
    })});
    const data = await response.json();
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw Error('Сервер вернул некорректный ответ.');
    if (!response.ok) throw Error(data.error || 'Не удалось выполнить запрос.');
    return data;
  } catch (error) {
    if (signal?.aborted) throw error;
    if (expired) throw Error('Ожидание истекло. Повторите запрос или проверьте локальную модель.');
    if (error instanceof TypeError) throw Error('Нет соединения с приложением. Проверьте, что локальный сервер запущен.');
    throw error;
  } finally { clearTimeout(timer); signal?.removeEventListener('abort', abort); }
}
function saveHistory() {
  clearTimeout(saveTimer);
  try { localStorage.setItem(storageKey, JSON.stringify({version: 1, activeId, chats})); }
  catch { $('history-note').textContent = 'Не удалось сохранить историю. Диалоги доступны до закрытия страницы.'; }
}
function restoreHistory() {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return;
    if (raw.length > 5_000_000) throw Error();
    const saved = JSON.parse(raw);
    if (!saved || saved.version !== 1 || !Array.isArray(saved.chats) || !saved.chats.every(chat =>
      chat && typeof chat.id === 'string' && typeof chat.draft === 'string' && chat.draft.length <= 1200 &&
      (chat.project === null || (chat.project && typeof chat.project === 'object' && typeof chat.project.name === 'string')) &&
      Array.isArray(chat.turns) && chat.turns.every(turn => turn && typeof turn.question === 'string' &&
        turn.question.length <= 1200 && (turn.answer === null || typeof turn.answer === 'string' && turn.answer.length <= 12000)))) throw Error();
    chats = saved.chats;
    activeId = chats.some(chat => chat.id === saved.activeId) ? saved.activeId : chats[0]?.id || '';
    for (const chat of chats) for (const turn of chat.turns) if (!turn.answer) turn.error = 'Ответ не завершён. Можно повторить вопрос.';
  } catch { $('history-note').textContent = 'Не удалось прочитать сохранённую историю. Можно начать новый диалог.'; }
}
function cancelOperation() {
  if (!operation) return;
  const previous = operation;
  operation = null;
  previous.controller.abort();
  if (previous.turn) { previous.turn.error = 'Ответ остановлен.'; saveHistory(); }
  updateControls();
}
function createChat(project = null) {
  cancelOperation();
  const chat = {id: crypto.randomUUID(), project, turns: [], draft: ''};
  chats.unshift(chat); activeId = chat.id;
  showError(); closeSidebar(); renderChat(); saveHistory();
  (project ? $('message') : $('coin-query')).focus();
  return chat;
}
function switchChat(id) {
  cancelOperation(); activeId = id; showError(); closeSidebar(); renderChat(); saveHistory();
}
function closeSidebar() {
  document.body.dataset.sidebar = 'closed';
  $('chat-main').inert = false;
  $('sidebar-scrim').hidden = true;
  $('menu-button').setAttribute('aria-expanded', 'false');
  $('sidebar').inert = matchMedia('(max-width: 760px)').matches;
}
function renderHistory() {
  $('history').replaceChildren(...chats.map(chat => {
    const button = node('button', undefined, 'history-item');
    button.type = 'button'; button.setAttribute('aria-current', String(chat.id === activeId));
    const project = chat.project;
    const title = project?.name || 'Новый диалог';
    const copy = node('span', undefined, 'history-copy');
    copy.append(node('span', title, 'history-title'), node('span', chat.turns.at(-1)?.question || (project?.symbol || 'Выберите монету'), 'history-preview'));
    button.append(node('span', (project?.symbol || title).slice(0, 2).toUpperCase(), 'history-avatar'), copy);
    button.onclick = () => switchChat(chat.id);
    return button;
  }));
}
function renderMessages() {
  const chat = currentChat();
  $('messages').replaceChildren();
  for (const [index, turn] of chat.turns.entries()) {
    const user = node('article', undefined, 'message message-user');
    user.setAttribute('aria-label', 'Вы'); user.append(node('div', turn.question, 'user-bubble'));
    const assistant = node('article', undefined, 'message message-assistant');
    assistant.setAttribute('aria-label', 'Криптоскоп');
    const heading = node('div', undefined, 'assistant-heading');
    heading.append(node('span', '✳', 'assistant-avatar'), node('span', 'Криптоскоп'));
    assistant.append(heading);
    if (turn.answer) {
      assistant.append(node('div', turn.answer, 'message-content'));
      const meta = node('div', undefined, 'message-meta');
      meta.append(node('span', (turn.model || 'Qwen') + (turn.asOf ? ' · данные на ' + turn.asOf : '')));
      meta.append(node('span', turn.grounded ? 'По основаниям профиля' : 'Старый ответ: факты не сверены с профилем'));
      const copy = node('button', 'Копировать'); copy.type = 'button';
      copy.onclick = async () => {
        try { await navigator.clipboard.writeText(turn.answer); copy.textContent = 'Скопировано'; }
        catch { copy.textContent = 'Не удалось скопировать'; }
      };
      meta.append(copy);
      if (turn.truncated) meta.append(node('span', 'Достигнут лимит ответа. Задайте уточняющий вопрос.'));
      assistant.append(meta);
    } else if (turn.error) {
      assistant.append(node('div', turn.error, 'message-error'));
      const meta = node('div', undefined, 'message-meta'), retry = node('button', 'Повторить вопрос');
      retry.type = 'button'; retry.disabled = Boolean(operation); retry.onclick = () => sendMessage(index);
      meta.append(retry); assistant.append(meta);
    } else {
      const typing = node('div', undefined, 'typing'); typing.setAttribute('role', 'status');
      typing.append(node('i'), node('i'), node('i'), node('span', 'Изучаю вопрос…')); assistant.append(typing);
    }
    $('messages').append(user, assistant);
  }
  $('welcome').hidden = chat.turns.length > 0;
  requestAnimationFrame(() => { $('conversation-scroll').scrollTop = $('conversation-scroll').scrollHeight; });
}
function resizeComposer() { $('message').style.height = 'auto'; $('message').style.height = Math.min($('message').scrollHeight, 150) + 'px'; }
function updateControls() {
  const busy = Boolean(operation), project = currentChat()?.project, researching = operation?.kind === 'research';
  $('send-button').disabled = busy || !configReady || !project || !$('message').value.trim();
  $('send-button').hidden = operation?.kind === 'answer';
  $('stop-button').hidden = operation?.kind !== 'answer';
  $('coin-submit').disabled = operation?.kind === 'research';
  $('coin-cancel').hidden = operation?.kind !== 'research';
  $('coin-picker-loading').hidden = !researching;
  $('coin-picker-cancel').hidden = !researching;
  $('coin-picker-query').disabled = researching;
  $('coin-picker-submit').disabled = researching;
  $('coin-picker-submit').textContent = researching ? 'Загрузка…' : 'Выбрать и загрузить';
  document.querySelectorAll('[data-coin]').forEach(button => { button.disabled = researching; });
  $('message-form').setAttribute('aria-busy', String(operation?.kind === 'answer'));
  $('coin-form').setAttribute('aria-busy', String(operation?.kind === 'research'));
}
function renderChat() {
  const chat = currentChat(), project = chat.project;
  $('message').value = chat.draft;
  $('coin-query').value = project?.name || '';
  $('context-label').textContent = project ? project.symbol || project.name : 'Выбрать монету';
  $('coin-status').textContent = project ? project.name + (project.symbol ? ' · ' + project.symbol : '') +
    ' · ' + (project.market?.as_of ? 'Рыночный снимок: ' + project.market.as_of : 'Дата рыночного снимка не указана') : 'Выберите монету, чтобы начать разговор.';
  $('coin-choices').replaceChildren();
  $('welcome-title').textContent = project ? 'Что узнаем о ' + (project.symbol || project.name) + '?' : 'О какой монете поговорим?';
  $('welcome-copy').textContent = project ? 'Профиль загружен. Спросите о продукте, токеномике, рынке или рисках.' : 'Разберём проект, токеномику и риски.\nВыберите монету — и задавайте вопросы своими словами.';
  document.querySelectorAll('.welcome [data-coin]').forEach(button => { button.hidden = Boolean(project); });
  renderHistory(); renderMessages(); resizeComposer(); updateControls();
}
function openCoinPicker() {
  $('coin-picker-query').value = $('coin-query').value;
  if (operation?.kind !== 'research') { $('coin-picker-status').hidden = true; $('coin-picker-choices').replaceChildren(); }
  $('coin-picker').showModal();
  $('coin-picker-query').focus(); $('coin-picker-query').select();
}
function cancelCoinLookup() {
  if (operation?.kind !== 'research') return;
  cancelOperation(); renderChat(); $('coin-status').textContent += ' · Загрузка отменена.';
}
function closeCoinPicker() { cancelCoinLookup(); $('coin-picker').close(); }
function selectCoin(query) {
  if (operation?.kind === 'research') return;
  query = query.trim();
  if (!query) { $('coin-picker-query').value = ''; $('coin-picker-query').reportValidity(); return; }
  $('coin-picker-query').value = query;
  $('coin-query').value = query;
  return lookupCoin(query);
}
function downloadReport(result) {
  const name = (result.project.name || result.project.symbol || 'project').replace(/[^\p{L}\p{N}_-]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'project';
  const url = URL.createObjectURL(new Blob([result.markdown], {type: 'text/markdown;charset=utf-8'}));
  const link = node('a'); link.href = url; link.download = 'crypto-report-' + name + '-' + new Date().toISOString().replace(/[:.]/g, '-') + '.md';
  document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
async function lookupCoin(query = $('coin-query').value.trim(), coinId = '') {
  if (!query) { $('coin-query').focus(); return; }
  cancelOperation(); showError(); $('coin-choices').replaceChildren();
  $('coin-picker-choices').replaceChildren(); $('coin-picker-status').hidden = true;
  const pending = {controller: new AbortController(), kind: 'research'}; operation = pending;
  $('coin-status').textContent = 'Собираю сведения, рыночный снимок и открытые документы. Это может занять до трёх минут…';
  updateControls();
  try {
    const result = await request('/api/research', {query, coin_id: coinId}, pending.controller.signal, 180000);
    if (operation !== pending || pending.controller.signal.aborted) return;
    if (result.choices) {
      $('coin-status').textContent = 'Нашёл несколько монет. Выберите нужную:';
      $('coin-picker-status').textContent = $('coin-status').textContent;
      $('coin-picker-status').dataset.state = 'choices'; $('coin-picker-status').hidden = false;
      const choices = $('coin-picker').open ? $('coin-picker-choices') : $('coin-choices');
      choices.replaceChildren(...result.choices.map(coin => {
        const button = node('button', coin.name + ' / ' + coin.symbol.toUpperCase() + ' · ' + coin.id);
        button.type = 'button'; button.onclick = () => lookupCoin(query, coin.id); return button;
      }));
      return;
    }
    if (!result.project || typeof result.markdown !== 'string') throw Error('Сервер не вернул профиль монеты. Повторите поиск.');
    operation = null;
    $('coin-picker').close();
    const previous = currentChat(), draft = previous.draft;
    const chat = previous.project || previous.turns.length ? createChat(result.project) : previous;
    chat.project = result.project; chat.draft = draft;
    renderChat(); saveHistory(); downloadReport(result); $('message').focus();
  } catch (error) {
    if (operation === pending && !pending.controller.signal.aborted) {
      showError(error.message); $('coin-status').textContent = 'Не удалось загрузить монету. Предыдущий диалог сохранён.';
      $('coin-picker-status').textContent = 'Не удалось загрузить монету: ' + error.message;
      $('coin-picker-status').dataset.state = 'error'; $('coin-picker-status').hidden = false;
    }
  } finally { if (operation === pending) operation = null; updateControls(); }
}
async function sendMessage(retryIndex = null) {
  if (operation) return;
  const chat = currentChat(), project = chat.project;
  const question = retryIndex === null ? $('message').value.trim() : chat.turns[retryIndex]?.question;
  if (!question) return;
  if (!project) { $('coin-query').focus(); showError('Выберите монету для этого вопроса.'); return; }
  if (!configReady || !config.enabled) { showError('Включите локальную модель в настройках чата.'); openSettings(); return; }
  const previousTurns = retryIndex === null ? chat.turns : chat.turns.slice(0, retryIndex);
  const history = previousTurns.filter(turn => turn.answer).slice(-2).flatMap(turn => [
    {role: 'user', content: turn.question}, {role: 'assistant', content: turn.answer.slice(0, 1600)},
  ]);
  const turn = retryIndex === null ? {question, answer: null} : chat.turns[retryIndex];
  if (retryIndex === null) { chat.turns.push(turn); chat.draft = ''; $('message').value = ''; }
  turn.error = null;
  const pending = {controller: new AbortController(), kind: 'answer', turn}; operation = pending;
  showError(); renderMessages(); renderHistory(); resizeComposer(); updateControls(); saveHistory();
  try {
    const result = await request('/api/local-ai/chat', {project, question, history}, pending.controller.signal, (config.timeout + 15) * 1000);
    if (operation !== pending || pending.controller.signal.aborted || currentChat() !== chat) return;
    if (!result.local_ai?.content || typeof result.markdown !== 'string') throw Error('Модель не вернула текст ответа. Повторите вопрос.');
    turn.answer = result.local_ai.content; turn.model = result.local_ai.model;
    turn.grounded = result.local_ai.grounded === true;
    turn.truncated = result.local_ai.truncated || result.local_ai.content_truncated; turn.asOf = result.project.market?.as_of || '';
    chat.project = result.project; saveHistory(); renderMessages(); downloadReport(result);
  } catch (error) {
    if (operation === pending && !pending.controller.signal.aborted) { turn.error = error.message; saveHistory(); renderMessages(); }
  } finally {
    if (operation === pending) { operation = null; renderMessages(); updateControls(); }
  }
}
function openSettings() {
  $('model-enabled').checked = config.enabled; $('model-url').value = config.base_url;
  $('model-name').value = config.model; $('model-timeout').value = config.timeout;
  $('settings-dialog').showModal();
}
async function configureModel(check = false) {
  const value = {enabled: $('model-enabled').checked, base_url: $('model-url').value,
    model: $('model-name').value, timeout: Number($('model-timeout').value)};
  $('model-save').disabled = true; $('model-check').disabled = true;
  $('settings-status').textContent = check ? 'Проверяю соединение…' : 'Сохраняю…';
  try {
    if (check) {
      const result = await request('/api/local-ai/check', value);
      $('settings-status').textContent = 'Соединение работает. Модель: ' + result.model;
    } else {
      const result = await request('/api/local-ai/config', value);
      config = result.config; configReady = true; showError();
      $('settings-dialog').close(); updateControls();
    }
  } catch (error) { $('settings-status').textContent = error.message; }
  finally { $('model-save').disabled = false; $('model-check').disabled = false; }
}
async function initChat() {
  restoreHistory();
  let imported = null;
  try { const raw = sessionStorage.getItem('cryptoscope-chat-context-v1'); sessionStorage.removeItem('cryptoscope-chat-context-v1'); if (raw) imported = JSON.parse(raw); }
  catch { showError('Не удалось перенести профиль. Выберите монету в чате.'); }
  if (imported && typeof imported.name === 'string') createChat(imported);
  else if (!currentChat()) createChat();
  else renderChat();
  closeSidebar();
  try {
    const result = await request('/api/local-ai/config');
    config = result.config; configReady = true;
    if (result.error) showError(result.error);
  } catch (error) { showError(error.message); }
  updateControls();
}
$('new-chat').onclick = () => createChat();
$('coin-form').onsubmit = event => { event.preventDefault(); lookupCoin(); };
$('message-form').onsubmit = event => { event.preventDefault(); sendMessage(); };
$('coin-cancel').onclick = cancelCoinLookup;
$('coin-query').addEventListener('input', () => {
  if (operation?.kind === 'research') { cancelOperation(); $('coin-status').textContent = 'Введите название монеты и повторите поиск.'; }
  $('coin-choices').replaceChildren();
});
$('message').addEventListener('input', () => {
  currentChat().draft = $('message').value; resizeComposer(); updateControls();
  clearTimeout(saveTimer); saveTimer = setTimeout(saveHistory, 350);
});
$('message').addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) { event.preventDefault(); sendMessage(); }
});
$('context-button').onclick = openCoinPicker;
$('coin-picker-close').onclick = closeCoinPicker;
$('coin-picker-cancel').onclick = closeCoinPicker;
$('coin-picker').addEventListener('cancel', event => { event.preventDefault(); closeCoinPicker(); });
$('coin-picker-form').onsubmit = event => { event.preventDefault(); return selectCoin($('coin-picker-query').value); };
$('stop-button').onclick = () => { cancelOperation(); renderMessages(); };
document.querySelectorAll('[data-coin]').forEach(button => { button.onclick = () => selectCoin(button.dataset.coin); });
document.querySelectorAll('[data-question]').forEach(button => { button.onclick = () => {
  $('message').value = button.dataset.question; currentChat().draft = button.dataset.question;
  resizeComposer(); updateControls();
  if (currentChat().project) sendMessage(); else { $('coin-query').focus(); $('coin-status').textContent = 'Выберите монету — затем отправьте вопрос.'; }
}; });
$('menu-button').onclick = () => {
  const open = document.body.dataset.sidebar !== 'open';
  document.body.dataset.sidebar = open ? 'open' : 'closed'; $('sidebar-scrim').hidden = !open;
  $('chat-main').inert = open;
  $('menu-button').setAttribute('aria-expanded', String(open)); $('sidebar').inert = !open;
  if (open) $('new-chat').focus();
};
$('sidebar-scrim').onclick = () => { closeSidebar(); $('menu-button').focus(); };
document.addEventListener('keydown', event => { if (event.key === 'Escape' && document.body.dataset.sidebar === 'open') { closeSidebar(); $('menu-button').focus(); } });
matchMedia('(max-width: 760px)').addEventListener('change', closeSidebar);
$('settings-button').onclick = openSettings;
$('settings-close').onclick = () => $('settings-dialog').close();
$('settings-form').onsubmit = event => { event.preventDefault(); configureModel(); };
$('model-check').onclick = () => configureModel(true);
window.addEventListener('pagehide', () => { cancelOperation(); saveHistory(); });
initChat();
