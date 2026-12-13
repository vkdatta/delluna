export const name="building-2";
export const id="dl_cd5854a3a5e84f49b45c";
export const url=new URL("../icons/maps-places/buildings/building-2/building-2.svg?v=44e6b6f80e73e63e7e0d8fd0cb9440df6905f19887b2ce1bf5c389d43cde4e34",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
