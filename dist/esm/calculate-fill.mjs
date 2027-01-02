export const name="calculate-fill";
export const id="dl_e0aa23977851059d90a8";
export const url=new URL("../icons/math/operators/calculate/calculate-fill.svg?v=e8868c2e4ae522305a19d51c8d85bf94338c6c76de929b39759178b68451f007",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
