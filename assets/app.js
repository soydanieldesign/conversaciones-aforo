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

const exampleStory = document.querySelector('#example-story');
const examplePause = document.querySelector('#example-pause');
const examples = [['Lucía', 'El patio de las tardes'], ['Mateo', 'La ventana de mi infancia'], ['Valentina', 'La mesa de los encuentros']];
let exampleIndex = 0, exampleTimer = null, paused = false, changeTimer = null;
function stopExamples() { clearInterval(exampleTimer); clearTimeout(changeTimer); exampleTimer = null; exampleStory.classList.remove('is-changing'); }
function startExamples() {
  if (reduced.matches || paused || document.hidden || exampleTimer) return;
  exampleTimer = setInterval(() => {
    exampleStory.classList.add('is-changing');
    changeTimer = setTimeout(() => {
      exampleIndex = (exampleIndex + 1) % examples.length;
      const strong = document.createElement('strong'); strong.textContent = examples[exampleIndex][0];
      const title = document.createElement('em'); title.textContent = '«' + examples[exampleIndex][1] + '»';
      exampleStory.replaceChildren(strong, document.createTextNode(' imaginó '), title, document.createTextNode('.'));
      exampleStory.classList.remove('is-changing');
    }, 500);
  }, 6000);
}
if (!reduced.matches) { examplePause.hidden = false; startExamples(); }
examplePause.addEventListener('click', () => { paused = !paused; examplePause.textContent = paused ? 'Reanudar animación' : 'Pausar animación'; if (paused) stopExamples(); else startExamples(); });
reduced.addEventListener('change', () => { stopExamples(); examplePause.hidden = reduced.matches; if (!reduced.matches) startExamples(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) stopExamples(); else startExamples(); });
