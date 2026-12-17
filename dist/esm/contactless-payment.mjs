export const name="contactless-payment";
export const id="dl_0b30e8f3aadc47019371";
export const url=new URL("../icons/finance-commerce/payments-cards/contactless-payment/contactless-payment.svg?v=74365081c9fdbce709d019101ddd52058e8fbd7160f63e2da8b0667b96f90fc4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
