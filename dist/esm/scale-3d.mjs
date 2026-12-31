export const name="scale-3d";
export const id="dl_d771941261444a67a862";
export const url=new URL("../icons/shapes/geometry-vector/scale-3d/scale-3d.svg?v=6528e0eb3fc37ae892ba033d13135833b50317ea370bc4f3dfaad4ced6679baf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
