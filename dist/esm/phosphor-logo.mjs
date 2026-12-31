export const name="phosphor-logo";
export const id="dl_a40b0befca7c486f8377";
export const url=new URL("../icons/brands/logos/phosphor-logo/phosphor-logo.svg?v=7efec80e7b2758e64f71abf7c9059f8fde6e20d17379c3055336a668de88c4f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
