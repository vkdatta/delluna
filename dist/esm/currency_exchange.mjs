export const name="currency_exchange";
export const id="dl_ab113acfbf1fc0b43207";
export const url=new URL("../icons/finance-commerce/money-currency/currency_exchange/currency_exchange.svg?v=a1c3727e094a56c4c6985d7ab3e560fc731187a690014809daf64b6659fae44b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
