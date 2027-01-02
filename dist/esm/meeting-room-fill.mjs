export const name="meeting-room-fill";
export const id="dl_9945bfa549270d5ec856";
export const url=new URL("../icons/maps-places/buildings/meeting-room/meeting-room-fill.svg?v=a4350742c1aaf3500296a34827c88959124bb73bb5a9c65629c16951eab84830",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
