export const name="service-toolbox";
export const id="dl_f4e1c0599b4372739b27";
export const url=new URL("../icons/tools-energy/hand-tools/service-toolbox/service-toolbox.svg?v=1d4e51be59a677ae3982e5d89e3b4cf09e4aa2238755971bcec9ef6d32a3450b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
