export const name="circle-star";
export const id="dl_a35e201ba04a4e44a1b6";
export const url=new URL("../icons/symbols/ratings-favorites/circle-star/circle-star.svg?v=1a46c0cedd173ff26cf3d043606666019261d1a0740183c7b0175d7e7291abb1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
