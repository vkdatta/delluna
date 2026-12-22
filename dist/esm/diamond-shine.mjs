export const name="diamond-shine";
export const id="dl_98a37799dc95fc849664";
export const url=new URL("../icons/symbols/ratings-favorites/diamond-shine/diamond-shine.svg?v=222c47c4a3e5e510f3840257649b000189f7c8929698f2f5e0a981c91723647f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
