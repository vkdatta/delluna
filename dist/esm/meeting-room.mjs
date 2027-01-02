export const name="meeting-room";
export const id="dl_30a2ef5a7ed4118b81a9";
export const url=new URL("../icons/maps-places/buildings/meeting-room/meeting-room.svg?v=1176763b112943e5156a144dd0357ba0c26a44a29e414337d22048f83cc1ca1f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
