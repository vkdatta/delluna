export const name="room-preferences";
export const id="dl_2a2deee05bf223d56880";
export const url=new URL("../icons/ui/settings/room-preferences/room-preferences.svg?v=5f22d7ea5f36745655fe55e8491fd200797dff48dda3a075c40ee3668df5edf5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
