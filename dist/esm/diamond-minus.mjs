export const name="diamond-minus";
export const id="dl_2276d08c29a84eb1b762";
export const url=new URL("../icons/symbols/ratings-favorites/diamond-minus/diamond-minus.svg?v=097b22cc598f85cb769389ea56791bdca7e8931dcc9680807f80d4d9e7cc8c58",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
