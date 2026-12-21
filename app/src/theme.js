import { load, save } from './store.js';
const base = { bg: '#000000', card: '#1c1c1e', text: '#f5f5f7', muted: '#98989f', accent: '#0a84ff' };
export async function initTheme(box, reset) {
  let colors = { ...base, ...(await load('colors')) };
  const apply = () => Object.entries(colors).forEach(([k, v]) => { document.documentElement.style.setProperty('--' + k, v); box.querySelector(`[data-c=${k}]`).value = v; });
  box.addEventListener('input', e => { colors[e.target.dataset.c] = e.target.value; apply(); save('colors', colors); });
  reset.onclick = () => { colors = { ...base }; apply(); save('colors', colors); };
  apply();
}
