export const name="production-quantity-limits";
export const id="dl_5c1058891e1574519e9e";
export const url=new URL("../icons/tools-energy/hand-tools/production-quantity-limits/production-quantity-limits.svg?v=8ae2c64d76265f233d6f5bf2bd081c39e75a74f04f8857d917336f2475c43c2c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
