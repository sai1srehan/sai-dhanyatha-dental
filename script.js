document.getElementById('yr').textContent = new Date().getFullYear();
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('open')));

function sendWA(e){
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = `Hello, I would like to book an appointment.\nName: ${f.get('name')}\nPhone: ${f.get('phone')}\nTreatment: ${f.get('service')}\nPreferred date: ${f.get('date') || 'Any'}`;
  window.open('https://wa.me/917382187324?text=' + encodeURIComponent(msg), '_blank');
  return false;
}
