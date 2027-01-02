export const name="broadcast-on-home-fill";
export const id="dl_b60a4996ca01a14fa945";
export const url=new URL("../icons/maps-places/homes-houses/broadcast-on-home/broadcast-on-home-fill.svg?v=562b43ed86aa29322c01c1b80f9e33711303e91c2ce1bf16d2ef4b1c55150b05",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
