export const name="plus-square-fill";
export const id="dl_0c59d28d5f6f463aa8c2";
export const url=new URL("../icons/math/operators/plus-square/plus-square-fill.svg?v=d4e89df2c389e59919bc3ff9e778b5e41fc0ba7b1f50405a389a2c2b2ed9060e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
