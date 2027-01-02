export const name="seat-cool-left-fill";
export const id="dl_1a81c2b34499a6e99bdf";
export const url=new URL("../icons/transport/cars-road/seat-cool-left/seat-cool-left-fill.svg?v=d203484d1cb0f0db90a9b910b2f5891dadb7bdd0fd6a18c77f692ba3227ed212",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
