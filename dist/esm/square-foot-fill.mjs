export const name="square-foot-fill";
export const id="dl_ab168fa4e1f75e9ffadc";
export const url=new URL("../icons/tools-energy/hand-tools/square-foot/square-foot-fill.svg?v=d4edd645cc7422045b2671e591b8982100a9bb403a9329640ccbc0e6af91333f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
