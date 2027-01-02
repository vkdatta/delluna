export const name="crib-fill";
export const id="dl_ab007f2edc211eca9507";
export const url=new URL("../icons/smart-home/doors-windows-furniture/crib/crib-fill.svg?v=afabb233032a3969ecbd91b2846944045b48d909180755115bf77f77eb7a97bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
