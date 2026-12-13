export const name="number-circle-nine-light";
export const id="dl_e7c5d636e5be4ead9b25";
export const url=new URL("../icons/math/numbers/number-circle-nine/number-circle-nine-light.svg?v=fdd1be8c2b4f3b68b78c0027e43ce32620d3b7e8f5105307b8c8f816a508f9aa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
