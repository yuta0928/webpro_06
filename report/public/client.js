"use strict";
const configs = {
  games:{name:'ゲーム',fields:{title:'タイトル',genre:'ジャンル',platform:'プラットフォーム',price:'価格（円・未確認）',rating:'CERO区分'}},
  movies:{name:'映画',fields:{title:'タイトル',genre:'ジャンル',duration:'上映時間',rating:'区分',showInfo:'上映情報',price:'料金（円）'}},
  books:{name:'書籍',fields:{no:'教科書番号',title:'タイトル',publisher:'出版社',price:'価格（円・未定）'}}
};

const main = document.getElementById('main');

const error = document.getElementById('error');

let current = 'games';
function element(tag, text) {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  return e;
}

function button(text, action, parent = main) {
  const b = element('button',text); b.type = 'button';
  b.addEventListener('click', () => run(action)); parent.append(b);
}

async function run(action) {
  error.textContent = '';
  try { await action(); } catch (e) { error.textContent = e.message; }
}

async function api(system, suffix = '', method = 'GET', data) {
  const options = {method};
  if (data !== undefined) { options.headers = {'Content-Type':'application/json'}; options.body = JSON.stringify(data); }
  const r = await fetch('/api/' + system + suffix, options);
  if (!r.ok) { const body = await r.json(); throw new Error(body.error || '通信エラー'); }
  return r.status === 204 ? null : r.json();
}

function heading(text) { main.replaceChildren(element('h2',text)); }
async function list() {
  const s = current, items = await api(s);
  if (s !== current) return;
  heading(configs[s].name + '一覧');
  button('新規登録', () => form());
  const ul = element('ul'); main.append(ul);
  for (const item of items) {
    const li = element('li'); ul.append(li);
    button(item.title, () => detail(item.id), li);
  }
}

async function detail(id) {
  const s = current, item = await api(s,'/' + id);
  if (s !== current) return;
  heading(configs[s].name + '詳細');
  main.append(element('p','ID: ' + item.id));
  for (const [k,label] of Object.entries(configs[s].fields)) main.append(element('p',label + ': ' + item[k]));
  button('一覧へ',list); button('編集', () => form(item));
  button('削除', async () => {
    if (confirm('削除しますか？')) { await api(s,'/' + id,'DELETE'); await list(); }
  });
}

function form(item) {
  const s = current;
  heading(configs[s].name + (item ? '編集' : '登録'));
  const f = element('form'); main.append(f);
  const inputs = {};
  for (const [k,label] of Object.entries(configs[s].fields)) {
    const l = element('label',label), input = element('input');
    input.required = true; input.value = item ? item[k] : '';
    inputs[k] = input; l.append(input); f.append(l);
  }
  const submit = element('button','保存'); submit.type = 'submit'; f.append(submit);
  f.addEventListener('submit', e => {
    e.preventDefault(); run(async () => {
      const data = Object.fromEntries(Object.entries(inputs).map(([k,v]) => [k,v.value]));
      await api(s,item ? '/' + item.id : '',item ? 'PUT' : 'POST',data);
      if (item) await detail(item.id); else await list();
    });
  });
  button('戻る', () => item ? detail(item.id) : list());
}

function route() {
  const system = location.hash.slice(1);
  if (Object.prototype.hasOwnProperty.call(configs, system)) {
    current = system;
    run(list);
  } else {
    current = '';
    error.textContent = '';
    heading('目次');
    main.append(element('p', '管理するシステムを選択してください。'));
    const ul = element('ul'); main.append(ul);
    for (const [key, config] of Object.entries(configs)) {
      const li = element('li'); ul.append(li);
      button(config.name + '管理', () => { location.hash = key; }, li);
    }
  }
}
window.addEventListener('hashchange', route);
route();
