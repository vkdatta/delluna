export const name="circles-fill";
export const id="dl_ff40ae2bff47f1743290";
export const url=new URL("../icons/shapes/basic-shapes/circles/circles-fill.svg?v=6958bc9fb70a5109d7e4a8bba8de91e5f3e0a1426a5d0bf282bfd0dd451ac5fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
