export const name="paypal-logo-light";
export const id="dl_8169cabcdbc94c65bba6";
export const url=new URL("../icons/brands/logos/paypal-logo/paypal-logo-light.svg?v=cb3696aa52c7e0e380c10143830560643c3f7da80ead4c13dedbdc84c69a6d86",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
