export const name="currency-btc-light";
export const id="dl_ab032de94de0480090c3";
export const url=new URL("../icons/finance-commerce/money-currency/currency-btc/currency-btc-light.svg?v=6b9ecd1dfcc9eb2f9ec28fed931d2efbdaf510429a8e8c477b83f1fac8d76f67",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
