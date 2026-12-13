export const name="credit-card-plus";
export const id="dl_5422a69129ff47f0a937";
export const url=new URL("../icons/finance-commerce/payments-cards/credit-card-plus/credit-card-plus.svg?v=fb831a5f3f09f09a0118bc4abc92d32cd17466571ef716d2291d6e018e1b4ab6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
