export const name="cardholder-fill";
export const id="dl_67afd256be36462485aa";
export const url=new URL("../icons/finance-commerce/payments-cards/cardholder/cardholder-fill.svg?v=cb763c1999413639f27299f85fca8b901a750bf7efffb959481e1dfdf6c7c741",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
