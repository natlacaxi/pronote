function updateNetworkStatus(){
  const el=document.getElementById('offlineStatus');
  const online=navigator.onLine;
  el.textContent=online?'● En ligne':'● Hors connexion';
  el.classList.toggle('offline',!online);
}
window.addEventListener('online',updateNetworkStatus);
window.addEventListener('offline',updateNetworkStatus);
updateNetworkStatus();
