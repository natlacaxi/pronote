const root = document.documentElement;
const themeSelect = document.getElementById('themeSelect');
const radiusSelect = document.getElementById('radiusSelect');
const densitySelect = document.getElementById('densitySelect');
const customColor = document.getElementById('customColor');

const defaultSettings = {theme:'dark',accent:'#0A84FF',radius:'16px',density:'comfortable',preset:'apple'};
const presets = {
  night:   {theme:'dark',accent:'#8B5CF6',radius:'16px',density:'comfortable'},
  minimal: {theme:'light',accent:'#5B6472',radius:'8px',density:'compact'},
  apple:   {theme:'dark',accent:'#0A84FF',radius:'16px',density:'comfortable'},
  school:  {theme:'light',accent:'#16A36A',radius:'12px',density:'comfortable'}
};
function readSavedSettings(){
  try{return {...defaultSettings,...JSON.parse(localStorage.getItem('mypronote-settings-v2')||'{}')};}
  catch{return {...defaultSettings};}
}
let currentSettings = readSavedSettings();
function applySettings(settings){
  currentSettings={...currentSettings,...settings};
  const theme=currentSettings.theme||'light';
  const systemDark=window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.body.classList.toggle('dark',theme==='dark'||(theme==='system'&&systemDark));
  root.style.setProperty('--accent',currentSettings.accent||'#3478F6');
  root.style.setProperty('--card-radius',currentSettings.radius||'16px');
  document.body.classList.toggle('compact',currentSettings.density==='compact');
  themeSelect.value=theme;
  radiusSelect.value=currentSettings.radius||'16px';
  densitySelect.value=currentSettings.density||'comfortable';
  customColor.value=currentSettings.accent||'#3478F6';
  document.querySelectorAll('.color-choice').forEach(btn=>btn.classList.toggle('selected',btn.dataset.color.toLowerCase()===(currentSettings.accent||'#3478F6').toLowerCase()));
  document.querySelectorAll('.preset-button').forEach(btn=>btn.classList.toggle('selected',btn.dataset.preset===currentSettings.preset));
}
function saveSettings(){
  currentSettings={...currentSettings,theme:themeSelect.value,accent:root.style.getPropertyValue('--accent').trim()||'#3478F6',radius:radiusSelect.value,density:densitySelect.value};
  currentSettings.preset='';
  try{localStorage.setItem('mypronote-settings-v2',JSON.stringify(currentSettings));}catch{}
  applySettings(currentSettings);
}
function applyPreset(name){
  if(!presets[name])return;
  currentSettings={...currentSettings,...presets[name],preset:name};
  try{localStorage.setItem('mypronote-settings-v2',JSON.stringify(currentSettings));}catch{}
  applySettings(currentSettings);
}
applySettings(currentSettings);
[themeSelect,radiusSelect,densitySelect].forEach(el=>el.addEventListener('change',saveSettings));
document.querySelectorAll('.color-choice').forEach(btn=>btn.addEventListener('click',()=>{
  root.style.setProperty('--accent',btn.dataset.color);saveSettings();
}));
customColor.addEventListener('input',e=>{root.style.setProperty('--accent',e.target.value);saveSettings();});
document.querySelectorAll('.preset-button').forEach(btn=>btn.addEventListener('click',()=>applyPreset(btn.dataset.preset)));
if(window.matchMedia){
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if(currentSettings.theme==='system')applySettings(currentSettings);});
}
