export const name="circle-equal";
export const id="dl_0feed34b13f54ca39a98";
export const url=new URL("../icons/math/operators/circle-equal/circle-equal.svg?v=265e478e34a88e3512d8fb98048d7c58cbc053ae83ba9b6534a0cee1a81841b5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
