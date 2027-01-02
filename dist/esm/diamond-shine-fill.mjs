export const name="diamond-shine-fill";
export const id="dl_d7d51394712ea1d24d8f";
export const url=new URL("../icons/symbols/ratings-favorites/diamond-shine/diamond-shine-fill.svg?v=bf58a6e9c56333646b1e7931b0296ae170baa9bf2c5e714df1a778857d087d35",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
