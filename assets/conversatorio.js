const demoEntries = [{name:"Lucía Ejemplo", contact:"lucia@example.com"},{name:"Mateo Ejemplo", contact:"mateo@example.com"}];
const demoForm = document.querySelector('#demo-registration');
const demoList = document.querySelector('#demo-list');
const demoStatus = document.querySelector('#demo-status');
demoForm.addEventListener('submit', event => {
  event.preventDefault(); if (!demoForm.reportValidity()) return;
  const name = document.querySelector('#demo-name').value.trim();
  const contact = document.querySelector('#demo-contact').value.trim();
  if (!name || !contact) return;
  const item = document.createElement('li'); const title = document.createElement('strong'); const detail = document.createElement('span');
  title.textContent = name; detail.textContent = contact + ' · Práctica'; item.append(title, detail); demoList.append(item);
  demoEntries.push({name, contact}); demoForm.reset(); demoStatus.textContent = 'Registro de práctica agregado en esta página. No se ha reservado ningún cupo.';
});
document.querySelector('#demo-download').addEventListener('click', () => {
 const safe = value => '"' + (/^[\s]*[=+@\-\t\r]/.test(value) ? "'" + value : value).replace(/"/g, '""') + '"';
 const csv = '\ufefftipo,nombre,correo\r\n' + demoEntries.map(e => ['EJEMPLO', e.name, e.contact].map(safe).join(',')).join('\r\n') + '\r\n';
 const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'})); link.download='inscripciones-practica.csv'; link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});
