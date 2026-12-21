document.getElementById('goalForm').addEventListener('submit',async event=>{
  event.preventDefault();const input=document.getElementById('goalInput');const text=input.value.trim();if(!text)return;
  workspace.goals.push({text,done:false});input.value='';renderGoals();await persistWorkspace();
});
goalList.addEventListener('change',async event=>{
  const index=Number(event.target.dataset.goalCheck);if(Number.isInteger(index)&&workspace.goals[index]){workspace.goals[index].done=event.target.checked;renderGoals();await persistWorkspace();}
});
goalList.addEventListener('click',async event=>{
  const button=event.target.closest('[data-goal-remove]');if(!button)return;
  workspace.goals.splice(Number(button.dataset.goalRemove),1);renderGoals();await persistWorkspace();
});
