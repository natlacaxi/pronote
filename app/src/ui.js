const el = (tag, text = '', cls = '') => Object.assign(document.createElement(tag), { textContent: text, className: cls });
export function render(box, items) {
  box.replaceChildren();
  if (!items?.length) return box.append(el('p', 'Rien à afficher.'));
  let group;
  for (const i of items) {
    if (i.group !== group) box.append(el('h2', group = i.group));
    const row = el('article'), info = el('div');
    info.append(el('strong', i.title), el('p', i.sub));
    row.append(info, el('span', i.side));
    box.append(row);
  }
}
