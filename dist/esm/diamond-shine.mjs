export const name="diamond-shine";
export const id="dl_98a37799dc95fc849664";
export const url=new URL("../icons/symbols/ratings-favorites/diamond-shine/diamond-shine.svg?v=5a0bf716882875845888d2d968c7fc68de2718c70581e45f0ab51f1160f28fd9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
