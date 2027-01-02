export const name="deck-fill";
export const id="dl_c2555dcdc8a90a13336f";
export const url=new URL("../icons/smart-home/doors-windows-furniture/deck/deck-fill.svg?v=50310884b71cffd06ba599a9e0e1246dfcec0b6d445509511ac54035c4469f58",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
