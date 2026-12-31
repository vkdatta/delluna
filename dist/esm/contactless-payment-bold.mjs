export const name="contactless-payment-bold";
export const id="dl_42e959bc9bef40a4afc9";
export const url=new URL("../icons/finance-commerce/payments-cards/contactless-payment/contactless-payment-bold.svg?v=47c996ae23d10a72d47ac898fbd174848321a8e83dba4c646fc8af73f74b7749",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
