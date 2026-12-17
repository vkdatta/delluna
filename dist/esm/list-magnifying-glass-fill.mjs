export const name="list-magnifying-glass-fill";
export const id="dl_00415ec723d64b72b1c9";
export const url=new URL("../icons/text-editing/lists/list-magnifying-glass/list-magnifying-glass-fill.svg?v=2cbe1fb348018244df5b14210638a512f9c951594417b054c7915e5b74f9766c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
