export const name="rtt";
export const id="dl_2155e35765149f9f9a9f";
export const url=new URL("../icons/development/code/rtt/rtt.svg?v=90bbcc5241ee29926a94f20fbd02926edf28bbfa663386b1194968829ff67282",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
