export const name="price_change";
export const id="dl_b52003eecd391e344d62";
export const url=new URL("../icons/finance-commerce/money-currency/price_change/price_change.svg?v=0172bf92d71858f568683f855619ba80dfd378da0b7ec5d22cc89cf62af4b3d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
