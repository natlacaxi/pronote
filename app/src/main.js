import { connectQR, reconnect, fetchAll } from './pronote.js';
import { readQR } from './qr.js';
import { render } from './ui.js';
import { load, save, wipe } from './store.js';
import { initTheme } from './theme.js';
const $ = id => document.getElementById(id);
let data = {}, tab = 'cours';
const show = () => {
  const settings = tab === 'reglages';
  $('settings').hidden = !settings; $('list').hidden = settings;
  if (!settings) render($('list'), data[tab]);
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
  if (!/^\d{4}$/.test($('pin').value)) throw new Error('Saisis d’abord le code à 4 chiffres.');
  return connectQR(await readQR(file), $('pin').value);
});
document.querySelector('nav').onclick = e => { if (e.target.dataset.t) { tab = e.target.dataset.t; show(); } };
$('refresh').onclick = () => run(reconnect);
$('logout').onclick = async () => { await wipe(); location.reload(); };
initTheme($('colors'), $('reset'));
load('data').then(d => { if (d) { data = d; show(); } run(reconnect); });
