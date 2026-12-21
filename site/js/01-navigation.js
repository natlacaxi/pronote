const navButtons = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');
const pageNames = {home:'Vue d’ensemble', timetable:'Emploi du temps', grades:'Notes & moyennes', homework:'Devoirs', personal:'Mon espace', settings:'Paramètres'};

function showPage(name){
  pages.forEach(p=>p.classList.toggle('active',p.id===`page-${name}`));
  navButtons.forEach(b=>b.classList.toggle('active',b.dataset.page===name));
  document.getElementById('pageName').textContent=pageNames[name]||'Mon espace';
  document.getElementById('sidebar').classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
}
navButtons.forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.goto)));
document.getElementById('menuButton').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
