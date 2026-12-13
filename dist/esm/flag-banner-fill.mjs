export const name="flag-banner-fill";
export const id="dl_d235bc95eac2420e8f85";
export const url=new URL("../icons/symbols/flags-signs/flag-banner/flag-banner-fill.svg?v=ee4f7377d338b65f330a519fea7729e56b7435d089a7cef4f1f56cd1dbec3129",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
