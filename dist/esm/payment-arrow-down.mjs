export const name="payment-arrow-down";
export const id="dl_69e86c683c89a1d14a11";
export const url=new URL("../icons/finance-commerce/money-currency/payment-arrow-down/payment-arrow-down.svg?v=8c5f0d2e01e98db279fc78ad4a9779410eec3a27e58b75968b177d01f27a38ab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
