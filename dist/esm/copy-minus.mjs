export const name="copy-minus";
export const id="dl_ad5c49a3d499474dbfe9";
export const url=new URL("../icons/math/operators/copy-minus/copy-minus.svg?v=4853289cef0695cd351d8ddfcbb6fe57ff3a5c4412e6b0d868179a332c54a3ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
