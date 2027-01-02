export const name="prayer-times-fill";
export const id="dl_24af3c58da557eb0e88e";
export const url=new URL("../icons/math/operators/prayer-times/prayer-times-fill.svg?v=f15fede0662ccbe2d8482ec9a1ce644aba02086230011ff295fef1f1c960f7d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
