export const name="plus-circle-duotone";
export const id="dl_5754bcde7caf4891b9c3";
export const url=new URL("../icons/math/operators/plus-circle/plus-circle-duotone.svg?v=96f01d50fb5c1c830a8a136e43a3254db228a4a1db2cbc6afabc057b7a7b4471",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
