const form = document.querySelector('#story');
const result = document.querySelector('#result');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  for (const [field, output] of [['place','rplace'], ['memory','rmemory'], ['keep','rkeep']]) {
    document.getElementById(output).textContent = document.getElementById(field).value.trim();
  }
  result.hidden = false;
  result.scrollIntoView({behavior: reduced.matches ? 'auto' : 'smooth', block:'start'});
  result.focus({preventScroll:true});
});
document.querySelector('#download').addEventListener('click', () => {
  const quote = value => '"' + (/^[\s]*[=+@\-\t\r]/.test(value) ? "'" + value : value).replace(/"/g, '""') + '"';
  const values = ['place','memory','keep'].map(id => document.getElementById(id).value.trim());
  const csv = '\ufefflugar,recuerdo,conservar\r\n' + values.map(quote).join(',') + '\r\n';
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'}));
  link.download = 'mi-ficha-conversaciones.csv'; link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});
const topLink = document.querySelector('.back-to-top');
const syncTop = () => { topLink.classList.toggle('is-visible', window.scrollY > 400); };
window.addEventListener('scroll', syncTop, {passive:true}); syncTop();
