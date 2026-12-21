'use strict';
const search = document.getElementById('search');
const reader = document.querySelector('article[data-project]');
function remember(k, v) {
  try { localStorage.setItem('harness.'+k, v); } catch {}
}
function recall(k) {
  try { return localStorage.getItem('harness.'+k); } catch { return null; }
}
if (search) {
  const key = search.parentElement.dataset.key;
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const rows = [...document.querySelectorAll('.entries li')];
  const stages = [...document.querySelectorAll('.stage')];
  function refresh() {
    const query = search.value.toLowerCase().trim().split(/\s+/);
    const filter = buttons.find(b=>b.getAttribute('aria-pressed')==='true').dataset.filter;
    let visible = 0;
    for (const row of rows) {
      const hay = (row.textContent+' '+row.dataset.text).toLowerCase();
      row.hidden = (filter==='核心' ? row.dataset.core!=='1' : filter!=='全部' && row.dataset.type!==filter) || !query.every(t=>hay.includes(t));
      if (!row.hidden) visible++;
    }
    for (const stage of stages) {
      stage.hidden = !stage.querySelector('li:not([hidden])');
      document.querySelector('.road a[href="#'+stage.id+'"]').hidden = stage.hidden;
    }
    document.getElementById('found').textContent = visible ? visible+' / '+rows.length+' 份' : '没有匹配的文件，试试清空搜索或选择全部。';
  }
  buttons.forEach(b=>b.addEventListener('click',()=>{
    buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    refresh();
  }));
  search.addEventListener('input',refresh);
  window.addEventListener('pageshow',()=>{
    const path = recall(key);
    const match = rows.map(row=>row.querySelector('a')).find(a=>a.getAttribute('href')==='read/'+path);
    const last = document.getElementById('last');
    if (match) {
      last.href=match.href;
      last.textContent='继续阅读 '+match.textContent+' →';
      last.hidden=false;
    }
    refresh();
  });
}
if (reader) {
  remember(reader.dataset.project,reader.dataset.page);
  const wrap = document.getElementById('wrap');
  const box = document.querySelector('.source');
  function setWrap(v) {
    wrap.setAttribute('aria-pressed',String(v));
    box.classList.toggle('soft',v);
  }
  const defaultWrap = recall('wrap');
  setWrap(defaultWrap===null ? matchMedia('(max-width:44rem)').matches : defaultWrap==='true');
  wrap.addEventListener('click',()=>{
    const line = [...box.querySelectorAll('.row')].find(el=>el.getBoundingClientRect().bottom>55);
    const before = line?.getBoundingClientRect().top;
    const enabled = !box.classList.contains('soft');
    setWrap(enabled);
    remember('wrap',String(enabled));
    if (line) scrollBy(0,line.getBoundingClientRect().top-before);
  });
}

