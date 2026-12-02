const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {test} = require('node:test');
const vm = require('node:vm');

const script = readFileSync(join(__dirname, '../web/chat.js'), 'utf8').replace(/\ninitChat\(\);\s*$/, '');
const profile = {name: 'Bitcoin', symbol: 'BTC', description: 'Проверенные сведения', facts: {}, market: {as_of: '2026-11-17'}};
const report = {project: profile, markdown: '# Bitcoin\n\nОтчёт', local_ai: {content: 'Ответ о Bitcoin.', model: 'qwen-local'}};

function chatContext(respond) {
  const nodes = new Map(), stored = new Map(), session = new Map(), downloads = [], requests = [];
  function element(tag = 'div') {
    return {tag, value: '', textContent: '', hidden: false, children: [], style: {}, dataset: {}, handlers: {}, scrollHeight: 50,
      append(...children) {this.children.push(...children);}, replaceChildren(...children) {this.children = children;},
      setAttribute(key, value) {this[key] = value;}, addEventListener(key, handler) {this.handlers[key] = handler;},
      focus() {}, select() {}, remove() {}, showModal() {this.open = true;}, close() {this.open = false;},
      reportValidity() {this.validityReported = true; return Boolean(this.value);},
      click() {if (this.tag === 'a') downloads.push(this.download);},
    };
  }
  const quickCoins = ['BTC', 'ETH', 'SOL'].map(coin => Object.assign(element('button'), {dataset: {coin}}));
  const get = id => {if (!nodes.has(id)) nodes.set(id, element()); return nodes.get(id);};
  const storage = map => ({getItem: key => map.get(key) ?? null, setItem: (key, value) => map.set(key, value), removeItem: key => map.delete(key)});
  const context = vm.createContext({
    document: {getElementById: get, createElement: element, querySelectorAll: selector => selector === '[data-coin]' ? quickCoins : [], addEventListener() {}, body: element('body')},
    window: {addEventListener() {}}, crypto: require('node:crypto'), AbortController, Blob,
    URL: {createObjectURL: () => 'blob:test', revokeObjectURL() {}},
    matchMedia: () => ({matches: false, addEventListener() {}}), requestAnimationFrame: fn => fn(),
    setTimeout: () => 1, clearTimeout() {}, localStorage: storage(stored), sessionStorage: storage(session),
    async fetch(path, options) {
      const body = options.body && JSON.parse(options.body); requests.push({path, body});
      return {ok: true, json: async () => respond(path, body, options.signal)};
    },
    testProfile: profile,
  });
  const run = code => vm.runInContext(code, context);
  run(script); run('configReady = true; config.enabled = true; createChat(testProfile);');
  return {context, get, run, stored, session, downloads, requests, quickCoins};
}

test('the coin button opens a picker with the existing search instead of only focusing the upper field', () => {
  const state = chatContext(() => report);
  state.get('coin-query').value = 'Ethereum';
  state.get('message').value = 'Мой вопрос';
  state.get('context-button').onclick();
  assert.equal(state.get('coin-picker').open, true);
  assert.equal(state.get('coin-picker-query').value, 'Ethereum');
  assert.equal(state.get('message').value, 'Мой вопрос');
  assert.equal(state.requests.length, 0);
});

test('the picker explains the wait and stays open until the selected coin finishes loading', async () => {
  const other = {project: {...profile, name: 'Ethereum', symbol: 'ETH'}, markdown: '# Ethereum'};
  let resolve, started;
  const requestStarted = new Promise(done => {started = done;});
  const state = chatContext(() => new Promise(done => {resolve = done; started();}));
  state.get('context-button').onclick();
  state.get('coin-picker-query').value = '  Ethereum  ';
  const loading = state.get('coin-picker-form').onsubmit({preventDefault() {}});
  await requestStarted;
  assert.equal(state.get('coin-picker').open, true);
  assert.equal(state.get('coin-picker-loading').hidden, false);
  assert.equal(state.get('coin-picker-cancel').hidden, false);
  assert.equal(state.get('coin-picker-query').disabled, true);
  assert.equal(state.get('coin-picker-submit').disabled, true);
  assert.equal(state.get('coin-picker-submit').textContent, 'Загрузка…');
  assert(state.quickCoins.every(button => button.disabled));
  resolve(other); await loading;
  assert.equal(state.get('coin-picker').open, false);
  assert.equal(state.get('coin-picker-loading').hidden, true);
  assert.equal(state.get('coin-picker-query').disabled, false);
  assert.equal(state.requests[0].path, '/api/research');
  assert.equal(state.requests[0].body.query, 'Ethereum');
  assert.equal(state.run('currentChat().project.symbol'), 'ETH');
  assert.equal(state.downloads.length, 1);
});

test('picker presets remain available for changing an already selected coin', async () => {
  const state = chatContext(() => report);
  state.get('context-button').onclick();
  assert(state.quickCoins.every(button => !button.hidden));
  await state.quickCoins[0].onclick();
  assert.equal(state.get('coin-picker').open, false);
  assert.equal(state.requests[0].body.query, 'BTC');
  assert.equal(state.run('currentChat().project.symbol'), 'BTC');
});

test('blank searches and closing the picker preserve the current coin without requests', async () => {
  const state = chatContext(() => report);
  state.get('context-button').onclick();
  state.get('coin-picker-query').value = '   ';
  await state.get('coin-picker-form').onsubmit({preventDefault() {}});
  assert.equal(state.get('coin-picker').open, true);
  assert.equal(state.get('coin-picker-query').validityReported, true);
  state.get('coin-picker-close').onclick();
  assert.equal(state.get('coin-picker').open, false);
  assert.equal(state.run('currentChat().project.symbol'), 'BTC');
  assert.equal(state.requests.length, 0);
});

test('cancelling, closing or escaping the loading picker stops the request and ignores its late result', async () => {
  for (const action of ['cancel', 'close', 'escape']) {
    let resolve, started, signal;
    const requestStarted = new Promise(done => {started = done;});
    const state = chatContext((path, body, requestSignal) => new Promise(done => {
      resolve = done; signal = requestSignal; started();
    }));
    state.get('context-button').onclick();
    state.get('coin-picker-query').value = 'ETH';
    const loading = state.get('coin-picker-form').onsubmit({preventDefault() {}});
    await requestStarted;
    if (action === 'escape') state.get('coin-picker').handlers.cancel({preventDefault() {}});
    else state.get(action === 'cancel' ? 'coin-picker-cancel' : 'coin-picker-close').onclick();
    assert.equal(signal.aborted, true, action);
    assert.equal(state.get('coin-picker').open, false, action);
    assert.equal(state.get('coin-picker-loading').hidden, true, action);
    resolve({project: {...profile, name: 'Ethereum', symbol: 'ETH'}, markdown: '# Ethereum'});
    await loading;
    assert.equal(state.run('currentChat().project.symbol'), 'BTC', action);
    assert.equal(state.downloads.length, 0, action);
  }
});

test('ambiguous results remain selectable inside the open picker', async () => {
  const other = {project: {...profile, name: 'Example', symbol: 'EXM'}, markdown: '# Example'};
  const state = chatContext((path, body) => body.coin_id ? other : {choices: [{id: 'example', name: 'Example', symbol: 'EXM'}]});
  state.get('context-button').onclick();
  state.get('coin-picker-query').value = 'Example';
  await state.get('coin-picker-form').onsubmit({preventDefault() {}});
  assert.equal(state.get('coin-picker').open, true);
  assert.equal(state.get('coin-picker-loading').hidden, true);
  assert.match(state.get('coin-picker-status').textContent, /несколько монет/);
  await state.get('coin-picker-choices').children[0].onclick();
  assert.equal(state.get('coin-picker').open, false);
  assert.equal(state.run('currentChat().project.symbol'), 'EXM');
});

test('lookup errors appear inside the picker and allow another attempt', async () => {
  const state = chatContext(() => {throw Error('CoinGecko: лимит');});
  state.get('context-button').onclick();
  state.get('coin-picker-query').value = 'ETH';
  await state.get('coin-picker-form').onsubmit({preventDefault() {}});
  assert.equal(state.get('coin-picker').open, true);
  assert.equal(state.get('coin-picker-loading').hidden, true);
  assert.equal(state.get('coin-picker-status').hidden, false);
  assert.match(state.get('coin-picker-status').textContent, /CoinGecko: лимит/);
  assert.equal(state.get('coin-picker-query').disabled, false);
  assert.equal(state.get('coin-picker-submit').disabled, false);
  assert.equal(state.run('currentChat().project.symbol'), 'BTC');
});

test('chat sends the selected coin, retains follow-up context and downloads completed reports', async () => {
  const state = chatContext(() => report);
  state.get('message').value = 'Что это за монета?'; await state.run('sendMessage()');
  state.get('message').value = 'А какая у неё эмиссия?'; await state.run('sendMessage()');
  const sent = state.requests.at(-1);
  assert.equal(sent.path, '/api/local-ai/chat');
  assert.equal(sent.body.project.symbol, 'BTC');
  assert.deepEqual(sent.body.history, [{role: 'user', content: 'Что это за монета?'}, {role: 'assistant', content: report.local_ai.content}]);
  assert.equal(state.run('currentChat().turns.length'), 2);
  assert.equal(state.downloads.length, 2);
  assert.match(state.downloads[0], /^crypto-report-Bitcoin-.*\.md$/);
});

test('saved chat distinguishes profile-based replies from unverified older messages', async () => {
  const state = chatContext(() => ({...report, local_ai: {...report.local_ai, grounded: true, content_truncated: true}}));
  state.get('message').value = 'Что известно о проекте?'; await state.run('sendMessage()');
  assert.equal(state.run('currentChat().turns[0].grounded'), true);
  assert.equal(state.run('currentChat().turns[0].truncated'), true);
  const text = node => node.textContent + node.children.map(text).join(' ');
  assert.match(text(state.get('messages')), /По основаниям профиля/);
  state.run('delete currentChat().turns[0].grounded; renderMessages();');
  assert.match(text(state.get('messages')), /Старый ответ: факты не сверены с профилем/);
});

test('failed answers preserve the question and can be retried without duplicate messages', async () => {
  let attempts = 0;
  const state = chatContext(() => {if (++attempts === 1) throw Error('Модель недоступна'); return report;});
  state.get('message').value = 'Что известно об аудите?'; await state.run('sendMessage()');
  assert.equal(state.run('currentChat().turns[0].error'), 'Модель недоступна');
  assert.equal(state.downloads.length, 0);
  await state.run('sendMessage(0)');
  assert.equal(state.run('currentChat().turns.length'), 1);
  assert.equal(state.run('currentChat().turns[0].answer'), report.local_ai.content);
  assert.equal(state.downloads.length, 1);
});

test('switching conversations prevents a late answer from entering another chat or being downloaded', async () => {
  let resolve, started;
  const requestStarted = new Promise(done => {started = done;});
  const state = chatContext(() => new Promise(done => {resolve = done; started();}));
  state.get('message').value = 'Расскажи о проекте';
  const waiting = state.run('sendMessage()');
  await requestStarted;
  state.run('createChat()'); resolve(report); await waiting;
  assert.equal(state.run('currentChat().turns.length'), 0);
  assert.equal(state.downloads.length, 0);
  assert.equal(state.run('chats[1].turns[0].error'), 'Ответ остановлен.');
});

test('ambiguous coin searches preserve the old context until a specific coin is chosen', async () => {
  const other = {project: {...profile, name: 'Example', symbol: 'EXM'}, markdown: '# Example'};
  const state = chatContext((path, body) => body.coin_id ? other : {choices: [{id: 'example', name: 'Example', symbol: 'EXM'}]});
  await state.run("lookupCoin('Example')");
  assert.equal(state.run('currentChat().project.symbol'), 'BTC');
  assert.equal(state.downloads.length, 0);
  await state.get('coin-choices').children[0].onclick();
  assert.equal(state.requests.at(-1).body.coin_id, 'example');
  assert.equal(state.run('currentChat().project.symbol'), 'EXM');
  assert.equal(state.downloads.length, 1);
});

test('a failed coin search keeps the existing conversation and drafts', async () => {
  const state = chatContext(() => {throw Error('CoinGecko: лимит');});
  state.run("currentChat().draft = 'Мой вопрос';");
  await state.run("lookupCoin('ETH')");
  assert.equal(state.run('currentChat().project.symbol'), 'BTC');
  assert.equal(state.run('currentChat().draft'), 'Мой вопрос');
  assert.equal(state.get('chat-error').textContent, 'CoinGecko: лимит');
  assert.equal(state.downloads.length, 0);
});

test('reopening a saved dialogue restores messages without repeating requests or downloads', async () => {
  const state = chatContext(() => report);
  state.get('message').value = 'Какая цена?'; await state.run('sendMessage()');
  const count = state.requests.length;
  state.run("chats = []; activeId = ''; restoreHistory(); renderChat();");
  assert.equal(state.run('currentChat().project.symbol'), 'BTC');
  assert.equal(state.run('currentChat().turns[0].answer'), report.local_ai.content);
  assert.equal(state.requests.length, count);
  assert.equal(state.downloads.length, 1);
});

test('a profile handed over from the analysis screen opens directly without a new research download', async () => {
  const state = chatContext(() => ({config: {enabled: true, timeout: 120}}));
  state.session.set('cryptoscope-chat-context-v1', JSON.stringify(profile));
  await state.run('initChat()');
  assert.equal(state.run('currentChat().project.name'), 'Bitcoin');
  assert.equal(state.session.has('cryptoscope-chat-context-v1'), false);
  assert.equal(state.requests.length, 1);
  assert.equal(state.requests[0].path, '/api/local-ai/config');
  assert.equal(state.downloads.length, 0);
});

test('storage failure does not interrupt a conversation', async () => {
  const state = chatContext(() => report);
  state.context.localStorage = {setItem() {throw Error('QuotaExceeded');}};
  state.get('message').value = 'Что известно о рисках?'; await state.run('sendMessage()');
  assert.equal(state.run('currentChat().turns[0].answer'), report.local_ai.content);
  assert.match(state.get('history-note').textContent, /Не удалось сохранить/);
  assert.equal(state.downloads.length, 1);
});
