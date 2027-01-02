export const name="metro-fill";
export const id="dl_ef93bc67aa35330cfcf5";
export const url=new URL("../icons/transport/public-transit/metro/metro-fill.svg?v=e72194beb02469711bce97840df339d9ac6e49cedeca251772c84bc0b1ff01fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
