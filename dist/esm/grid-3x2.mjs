export const name="grid-3x2";
export const id="dl_fc74f1ed62ab444da7cb";
export const url=new URL("../icons/text-editing/tables/grid-3x2/grid-3x2.svg?v=2f7844ca1500fc7fb0bfa321eac9833b52feb92eb969e72f1855878d76174f67",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
