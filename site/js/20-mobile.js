const backdrop=document.querySelector('.backdrop');
const side=document.getElementById('sidebar');
new MutationObserver(()=>backdrop.classList.toggle('open',side.classList.contains('open'))).observe(side,{attributes:true});
backdrop.addEventListener('click',()=>side.classList.remove('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')side.classList.remove('open');});
document.querySelectorAll('.bottom-nav button').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.tab)));
const syncTabs=()=>{const id=document.querySelector('.page.active').id.slice(5);document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.toggle('active',b.dataset.tab===id));};
document.querySelectorAll('.page').forEach(p=>new MutationObserver(syncTabs).observe(p,{attributes:true}));
syncTabs();
