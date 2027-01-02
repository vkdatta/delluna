export const name="scoreboard-fill";
export const id="dl_67902e0d31e8a225a0fd";
export const url=new URL("../icons/leisure/sports/scoreboard/scoreboard-fill.svg?v=697615003c4deb4c38e27c28a87bbd1e45e870a977fb92c3066eb67572880892",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
