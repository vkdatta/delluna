export const name="invoice-fill";
export const id="dl_afc7bcd3365c4b9c8336";
export const url=new URL("../icons/finance-commerce/payments-cards/invoice/invoice-fill.svg?v=515a31a83215f81999ef36c35758ec86f8e1311a4fc72968f31e8c9dcc8785e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
