import { Preferences } from '@capacitor/preferences';
export const load = async k => JSON.parse((await Preferences.get({ key: k })).value || 'null');
export const save = (k, v) => Preferences.set({ key: k, value: JSON.stringify(v) });
export const wipe = () => Preferences.clear();
