export const name="number-eight";
export const id="dl_db0bc9dc8839459f8bf1";
export const url=new URL("../icons/math/numbers/number-eight/number-eight.svg?v=d8d210f81119707fedb4c30cfffc3f86e41147ccc15d97da8db123747b5c1f3d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
