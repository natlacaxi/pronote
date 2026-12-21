notesInput.addEventListener('input',()=>{
  notesState.textContent='Enregistrement…';
  clearTimeout(notesTimer);
  notesTimer=setTimeout(async()=>{workspace.notes=notesInput.value;notesState.textContent=await persistWorkspace()?'Enregistré sur cet appareil':'Erreur de sauvegarde';},350);
});
document.getElementById('clearNotesButton').addEventListener('click',async()=>{
  if(!confirm('Effacer toutes tes notes personnelles ?'))return;
  notesInput.value='';workspace.notes='';await persistWorkspace();notesState.textContent='Notes effacées';
});
