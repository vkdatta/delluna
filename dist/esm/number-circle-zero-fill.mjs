export const name="number-circle-zero-fill";
export const id="dl_768183f1a1a142b18814";
export const url=new URL("../icons/math/numbers/number-circle-zero/number-circle-zero-fill.svg?v=9b18c7eab0414b0e7938a3bb0004c94ad48034b839d9bb8d1af550652b2530e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
