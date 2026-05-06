
const cards=[...document.querySelectorAll('.card')];
const buttons=[...document.querySelectorAll('[data-filter]')];
const search=document.querySelector('#search');
let active='All';
function render(){
 const q=(search.value||'').toLowerCase().trim();
 cards.forEach(card=>{
  const matchesFilter=active==='All'||card.dataset.type===active;
  const matchesSearch=!q||card.dataset.search.includes(q);
  card.classList.toggle('hidden',!(matchesFilter&&matchesSearch));
 });
}
buttons.forEach(btn=>btn.addEventListener('click',()=>{buttons.forEach(b=>b.classList.remove('active'));btn.classList.add('active');active=btn.dataset.filter;render();}));
search.addEventListener('input',render);
