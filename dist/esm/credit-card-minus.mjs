export const name="credit-card-minus";
export const id="dl_eb975d6f49d14ad19096";
export const url=new URL("../icons/finance-commerce/payments-cards/credit-card-minus/credit-card-minus.svg?v=a37f27bb865bc9e60a05211f7db6bcd5ff50374d0f84311d7bf73d55372b5a9e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
