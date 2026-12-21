import './compat.js';
import * as pn from '@blockshub/pawnote-lts';
import { load, save } from './store.js';
async function keep(info, deviceUUID) {
  await save('auth', { url: info.url, username: info.username, token: info.token, kind: info.kind, navigatorIdentifier: info.navigatorIdentifier, deviceUUID });
}
export async function connectQR(qr, pin) {
  const session = pn.createSessionHandle(), deviceUUID = crypto.randomUUID();
  await keep(await pn.loginQrCode(session, { qr, pin, deviceUUID }), deviceUUID);
  return session;
}
export async function reconnect() {
  const auth = await load('auth');
  if (!auth) return null;
  const session = pn.createSessionHandle();
  await keep(await pn.loginToken(session, auth), auth.deviceUUID);
  return session;
}
const hm = d => d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const day = d => d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const note = g => !g ? '–' : g.kind === pn.GradeKind.Grade ? g.points.toLocaleString('fr-FR') : 'Non noté';
export async function fetchAll(session) {
  const week = pn.translateToWeekNumber(new Date(), session.instance.firstMonday);
  const out = { errors: [] };
  const part = async (name, fn) => { try { out[name] = await fn(); } catch (e) { out.errors.push(`${name} : ${e.message}`); } };
  await part('cours', async () => {
    const t = await pn.timetableFromWeek(session, week);
    pn.parseTimetable(session, t, { withSuperposedCanceledClasses: false, withCanceledClasses: true, withPlannedClasses: true });
    return t.classes.sort((a, b) => a.startDate - b.startDate).map(c => ({ group: day(c.startDate), title: c.subject?.name || c.title || 'Cours',
      sub: `${hm(c.startDate)} - ${hm(c.endDate)}  ${(c.classrooms || []).join(', ')}`, side: c.canceled ? 'Annulé' : c.status || '' }));
  });
  await part('devoirs', async () => (await pn.assignmentsFromWeek(session, week, week + 2)).sort((a, b) => a.deadline - b.deadline)
    .map(a => ({ group: day(a.deadline), title: a.subject.name, sub: a.description.replace(/<[^>]+>/g, ' '), side: a.done ? 'Fait' : 'À faire' })));
  await part('notes', async () => {
    const period = session.userResource.tabs.get(pn.TabLocation.Grades).defaultPeriod;
    const o = await pn.gradesOverview(session, period);
    return [{ group: period.name, title: 'Moyenne générale', sub: '', side: note(o.overallAverage) },
      ...o.grades.map(g => ({ group: 'Notes', title: g.subject.name, sub: g.comment, side: `${note(g.value)}/${note(g.outOf)}` }))];
  });
  return out;
}
