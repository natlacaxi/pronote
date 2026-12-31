import { connectQR, reconnect, fetchAll } from './pronote.js';
import { readQR } from './qr.js';
import { render, home } from './ui.js';
import { scanCamera } from './scan.js';
import { load, save, wipe } from './store.js';
import { initTheme } from './theme.js';
const $ = id => document.getElementById(id);
let data = {}, tab = 'accueil', stopScan = null;
const show = () => {
  const settings = tab === 'reglages';
  $('settings').hidden = !settings; $('list').hidden = settings;
  if (!settings) (tab === 'accueil' ? home($('list'), data) : render($('list'), data[tab]));
  $('title').textContent = { accueil: 'Aujourd’hui', cours: 'Cours', devoirs: 'Devoirs', notes: 'Notes', reglages: 'Réglages' }[tab];
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
};
async function run(job) {
  $('status').textContent = 'Connexion à Pronote…';
  try {
    const session = await job();
    if (!session) { $('login').hidden = false; $('status').textContent = ''; return; }
    data = await fetchAll(session); await save('data', data);
    $('login').hidden = true; $('status').textContent = data.errors.join(' | '); show();
  } catch (e) {
    $('status').textContent = 'Échec : ' + e.message;
    $('login').hidden = !!data.cours;
  }
}
$('photo').onchange = e => run(async () => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return null;
  const p = pin(); return connectQR(await readQR(file), p);
});
document.querySelector('nav').onclick = e => { const b = e.target.closest('button'); if (b) { tab = b.dataset.t; show(); } };
const pin = () => { if (!/^\d{4}$/.test($('pin').value)) throw new Error('Saisis d’abord le code à 4 chiffres.'); return $('pin').value; };
$('scan').onclick = () => run(async () => {
  const p = pin(); $('cam').hidden = false; stopScan = { aborted: false };
  try { return await connectQR(await scanCamera($('video'), stopScan), p); } finally { $('cam').hidden = true; }
});
$('cancel').onclick = () => { if (stopScan) stopScan.aborted = true; };
$('refresh').onclick = () => run(reconnect);
$('logout').onclick = async () => { await wipe(); location.reload(); };
initTheme($('colors'), $('reset'));
load('data').then(d => { if (d) { data = d; show(); } run(reconnect); });
