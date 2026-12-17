export const name="rectangle-goggles";
export const id="dl_5ff7e55634614577a66d";
export const url=new URL("../icons/devices/tablets-wearables/rectangle-goggles/rectangle-goggles.svg?v=f19b78bdf1f9ceab5d25f55eae81730b2c95e0f6cdfa08d333e022bc260040d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
