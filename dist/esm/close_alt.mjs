export const name="close_alt";
export const id="dl_a776a3d6efcb0506a33f";
export const url=new URL("../icons/math/operators/close_alt/close_alt.svg?v=9e671e9c4155d20a8840904039ca09769cb889ceaf71d8d7ff8df66c4fa92762",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
