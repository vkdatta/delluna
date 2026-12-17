export const name="paypal-logo-fill";
export const id="dl_2c158a0212574940b04d";
export const url=new URL("../icons/brands/logos/paypal-logo/paypal-logo-fill.svg?v=b49cb17698ca5c2d807577413f992b9d0050b2a94ca4c812c6e6441a32f9f820",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
