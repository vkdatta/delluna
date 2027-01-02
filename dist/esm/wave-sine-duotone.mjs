export const name="wave-sine-duotone";
export const id="dl_6802d1a5105a1f0297ef";
export const url=new URL("../icons/shapes/lines-dots-patterns/wave-sine/wave-sine-duotone.svg?v=78adacaeaf3ba2e2bed8d9d2c1c6be819e25253a65b5b045e62c673d3d4ef2d2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
