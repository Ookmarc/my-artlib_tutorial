
let INDEX = [];
async function loadIndex(){
  if (INDEX.length) return INDEX;
  const res = await fetch('assets/search-index.json');
  INDEX = await res.json();
  return INDEX;
}
function highlight(text, q){
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return text.slice(0, 160)+'…';
  const start = Math.max(0, i-60), end = Math.min(text.length, i+60);
  const pre = text.slice(start, i);
  const hit = text.slice(i, i+q.length);
  const post = text.slice(i+q.length, end);
  return (start>0?'…':'') + pre + '<em>' + hit + '</em>' + post + '…';
}
async function setupSearch(){
  const input = document.querySelector('.search input');
  const panel = document.querySelector('.results');
  const data = await loadIndex();
  input.addEventListener('input', () => {
    const q = input.value.trim();
    if (!q){ panel.style.display='none'; panel.innerHTML=''; return; }
    const ql = q.toLowerCase();
    const results = data.filter(it => (it.title.toLowerCase().includes(ql) || it.text.toLowerCase().includes(ql))).slice(0, 12);
    panel.innerHTML = results.map(it => '<a href="'+it.href+'"><strong>'+it.title+'</strong><br/><span>'+highlight(it.text, q)+'</span></a>').join('');
    panel.style.display = results.length ? 'block' : 'none';
  });
  document.addEventListener('click', (e)=>{
    if (!panel.contains(e.target) && e.target !== input){ panel.style.display='none'; }
  })
}
document.addEventListener('DOMContentLoaded', setupSearch);
