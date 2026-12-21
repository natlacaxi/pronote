/* Stockage local : IndexedDB, sans envoyer les données au backend. */
const DB_NAME='mypronote-local-v1';
const STORE='workspace';
let db;
function openDatabase(){
  return new Promise((resolve,reject)=>{
    if(!('indexedDB' in window)){reject(new Error('IndexedDB indisponible'));return;}
    const request=indexedDB.open(DB_NAME,1);
    request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains(STORE))request.result.createObjectStore(STORE,{keyPath:'key'});};
    request.onsuccess=()=>{db=request.result;resolve(db);};
    request.onerror=()=>reject(request.error);
  });
}
function dbGet(key){
  return new Promise((resolve,reject)=>{
    const request=db.transaction(STORE,'readonly').objectStore(STORE).get(key);
    request.onsuccess=()=>resolve(request.result?.value);
    request.onerror=()=>reject(request.error);
  });
}
function dbSet(key,value){
  return new Promise((resolve,reject)=>{
    const request=db.transaction(STORE,'readwrite').objectStore(STORE).put({key,value,updatedAt:new Date().toISOString()});
    request.onsuccess=()=>resolve();
    request.onerror=()=>reject(request.error);
  });
}
function dbDelete(key){
  return new Promise((resolve,reject)=>{
    const request=db.transaction(STORE,'readwrite').objectStore(STORE).delete(key);
    request.onsuccess=()=>resolve();
    request.onerror=()=>reject(request.error);
  });
}
