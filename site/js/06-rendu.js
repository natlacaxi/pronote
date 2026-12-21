const emptyWorkspace={notes:'',goals:[],favorites:[]};
let workspace={...emptyWorkspace};
const notesInput=document.getElementById('personalNotes');
const notesState=document.getElementById('notesSaveState');
const goalList=document.getElementById('goalList');
const favoriteList=document.getElementById('favoriteList');
let notesTimer;
function safeText(value){return String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function renderGoals(){
  goalList.innerHTML='';
  workspace.goals.forEach((goal,index)=>{
    const li=document.createElement('li');
    li.innerHTML=`<label class="check-line"><input type="checkbox" data-goal-check="${index}" ${goal.done?'checked':''}><span class="${goal.done?'done':''}">${safeText(goal.text)}</span></label><button class="remove-local" data-goal-remove="${index}" aria-label="Supprimer">×</button>`;
    goalList.append(li);
  });
}
function renderFavorites(){
  favoriteList.innerHTML='';
  workspace.favorites.forEach((favorite,index)=>{
    const li=document.createElement('li');
    li.innerHTML=`<a href="${safeText(favorite.url)}" target="_blank" rel="noopener noreferrer">${safeText(favorite.title)}</a><button class="remove-local" data-favorite-remove="${index}" aria-label="Supprimer">×</button>`;
    favoriteList.append(li);
  });
}
async function persistWorkspace(){
  try{await dbSet('workspace',workspace);return true;}
  catch{notesState.textContent='Erreur de sauvegarde locale';return false;}
}
async function initWorkspace(){
  try{
    await openDatabase();
    const stored=await dbGet('workspace');
    if(stored&&typeof stored==='object')workspace={...emptyWorkspace,...stored};
    notesInput.value=workspace.notes||'';
    renderGoals();renderFavorites();
    notesState.textContent='Enregistré sur cet appareil';
  }catch{
    notesState.textContent='Stockage local indisponible sur ce navigateur';
    notesInput.disabled=true;
  }
}
