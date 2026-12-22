export const name="contactless-payment-duotone";
export const id="dl_216f21ce053a473793d3";
export const url=new URL("../icons/finance-commerce/payments-cards/contactless-payment/contactless-payment-duotone.svg?v=6c445b3019c5fd93adfb8f1d0cd1bed6e456b636ccf7731d025db2e36a3e48b9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
