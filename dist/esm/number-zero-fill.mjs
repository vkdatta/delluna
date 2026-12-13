export const name="number-zero-fill";
export const id="dl_e24e7d1ed5db4b0ca11b";
export const url=new URL("../icons/math/numbers/number-zero/number-zero-fill.svg?v=95250bb8be9968871ab7ca016c8c93c6a60a94d3f6ec48dbace73484c580325d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
