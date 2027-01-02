export const name="service-toolbox-fill";
export const id="dl_28e17343482265f694c9";
export const url=new URL("../icons/tools-energy/hand-tools/service-toolbox/service-toolbox-fill.svg?v=7c5503fd51cf0a9d3346920621acb3d2f267c907d2b2492247cf28da370b44ff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
