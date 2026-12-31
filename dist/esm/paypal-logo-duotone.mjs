export const name="paypal-logo-duotone";
export const id="dl_732bb86256b443f19bb3";
export const url=new URL("../icons/brands/logos/paypal-logo/paypal-logo-duotone.svg?v=29a8545ddea5d4bd0d387e8b2ec639325aaff45c21637544ead41e6db484a18e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
