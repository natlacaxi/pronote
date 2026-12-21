const COLOR_KEY='mypronote-colors';
const pickers=document.querySelectorAll('[data-var]');
let colors={};
try{colors=JSON.parse(localStorage.getItem(COLOR_KEY))||{};}catch{}
const toHex=v=>/^#\w{3}$/.test(v)?'#'+[...v.slice(1)].map(c=>c+c).join(''):v;
function applyColors(){
  pickers.forEach(p=>{
    const name='--'+p.dataset.var, value=colors[p.dataset.var];
    value?document.body.style.setProperty(name,value):document.body.style.removeProperty(name);
    p.value=toHex(getComputedStyle(document.body).getPropertyValue(name).trim());
  });
  const bg=getComputedStyle(document.body).getPropertyValue('--bg').trim();
  document.documentElement.style.background=bg;
  document.querySelector('meta[name="theme-color"]').content=bg;
}
function saveColors(){try{localStorage.setItem(COLOR_KEY,JSON.stringify(colors));}catch{}applyColors();}
pickers.forEach(p=>p.addEventListener('input',()=>{colors[p.dataset.var]=p.value;saveColors();}));
document.getElementById('resetColors').addEventListener('click',()=>{colors={};saveColors();applySettings({accent:'#0A84FF'});saveSettings();});
new MutationObserver(applyColors).observe(document.body,{attributes:true,attributeFilter:['class']});
applyColors();
