export const name="grid-4x4-fill";
export const id="dl_20afe0eeb652fe702e7a";
export const url=new URL("../icons/text-editing/tables/grid-4x4/grid-4x4-fill.svg?v=46ec54cd21a54b05b105103bd1ccf18672cca34ba3cbec449d1b01cd62973bc4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
