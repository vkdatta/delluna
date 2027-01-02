export const name="charger-fill";
export const id="dl_fd075a0d6459a762d10b";
export const url=new URL("../icons/tools-energy/power-electricity/charger/charger-fill.svg?v=1a49d3c3f7585310e9bc329efdf163fb5eb7bcb71f681b3e9b885cb0f2ee8ece",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
