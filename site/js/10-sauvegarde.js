document.getElementById('exportDataButton').addEventListener('click',()=>{
  const payload={app:'MyPronote',version:'0.6.0',exportedAt:new Date().toISOString(),workspace};
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='mypronote-donnees-personnelles.json';link.click();URL.revokeObjectURL(url);
});
document.getElementById('importDataInput').addEventListener('change',async event=>{
  const file=event.target.files?.[0];if(!file)return;
  try{
    const payload=JSON.parse(await file.text());
    if(payload.app!=='MyPronote'||!payload.workspace||typeof payload.workspace.notes!=='string'||!Array.isArray(payload.workspace.goals)||!Array.isArray(payload.workspace.favorites))throw new Error('Format invalide');
    if(!confirm('Remplacer tes données personnelles actuelles par celles du fichier ?'))return;
    workspace={...emptyWorkspace,...payload.workspace};notesInput.value=workspace.notes;renderGoals();renderFavorites();await persistWorkspace();notesState.textContent='Données importées';
  }catch(error){alert('Import impossible : fichier invalide ou illisible.');}
  finally{event.target.value='';}
});
initWorkspace();
