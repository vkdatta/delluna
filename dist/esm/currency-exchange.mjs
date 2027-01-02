export const name="currency-exchange";
export const id="dl_ab113acfbf1fc0b43207";
export const url=new URL("../icons/finance-commerce/money-currency/currency-exchange/currency-exchange.svg?v=105d33319e5c519139600adc665335788d00a60a3e41d093317d1bf6a9fe8742",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
