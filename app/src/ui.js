const el = (tag, text = '', cls = '') => Object.assign(document.createElement(tag), { textContent: text, className: cls });
const hue = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
export function render(box, items, empty = 'Rien à afficher.') {
  box.replaceChildren();
  if (!items?.length) return box.append(el('p', empty, 'empty'));
  let group, card;
  for (const i of items) {
    if (i.group !== group) { box.append(el('h2', group = i.group)); box.append(card = el('div', '', 'card')); }
    const row = el('div', '', 'row'), dot = el('i'), info = el('div', '', 'info');
    dot.style.background = `hsl(${hue(i.title)} 70% 60%)`;
    info.append(el('strong', i.title)); if (i.sub) info.append(el('p', i.sub));
    row.append(dot, info, el('span', i.side || '', i.side === 'Annulé' ? 'bad' : ''));
    card.append(row);
  }
}
export function home(box, data) {
  const today = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  box.replaceChildren(el('h2', today));
  const lessons = (data.cours || []).filter(c => c.group === today);
  const todo = (data.devoirs || []).filter(d => d.side === 'À faire');
  const avg = (data.notes || [])[0];
  const stats = el('div', '', 'stats');
  for (const [n, l] of [[lessons.length, 'cours'], [todo.length, 'devoirs'], [avg?.side ?? '–', 'moyenne']]) { const s = el('div', '', 'card stat'); s.append(el('b', String(n)), el('small', l)); stats.append(s); }
  box.append(stats);
  const a = el('div'), b = el('div'); box.append(a, b);
  render(a, lessons.map(l => ({ ...l, group: 'Cours du jour' })), 'Aucun cours aujourd’hui.');
  render(b, todo.slice(0, 4).map(d => ({ ...d, group: 'Prochains devoirs' })), 'Aucun devoir à faire.');
}
