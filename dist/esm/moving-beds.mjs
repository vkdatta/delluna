export const name="moving-beds";
export const id="dl_603a117d57614f7e116b";
export const url=new URL("../icons/smart-home/doors-windows-furniture/moving-beds/moving-beds.svg?v=1873c7f7f56061052b167632c9011eeb2679558c0582fa4416abec2b7003327a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
