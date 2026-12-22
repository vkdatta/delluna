export const name="bicycle-light";
export const id="dl_ff8a2c2f0a95438496f7";
export const url=new URL("../icons/transport/bikes-scooters/bicycle/bicycle-light.svg?v=66b515a1b35ff03e82c9279d024e744a899a5b1c4950ab15219653e3024904e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
