document.getElementById('favoriteForm').addEventListener('submit',async event=>{
  event.preventDefault();const title=document.getElementById('favoriteTitle');const url=document.getElementById('favoriteUrl');
  if(!title.value.trim()||!url.validity.valid)return;
  workspace.favorites.push({title:title.value.trim(),url:url.value.trim()});title.value='';url.value='';renderFavorites();await persistWorkspace();
});
favoriteList.addEventListener('click',async event=>{
  const button=event.target.closest('[data-favorite-remove]');if(!button)return;
  workspace.favorites.splice(Number(button.dataset.favoriteRemove),1);renderFavorites();await persistWorkspace();
});
