export const name="nuclear-plant-duotone";
export const id="dl_472c5ed8d7ba4a37b820";
export const url=new URL("../icons/tools-energy/power-electricity/nuclear-plant/nuclear-plant-duotone.svg?v=00e00646763d91da5bf4f73a1dac4da84fbb15ce9c12cf9299f0b5291b7916f9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
