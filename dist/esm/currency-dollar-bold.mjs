export const name="currency-dollar-bold";
export const id="dl_42bff867295546678cb1";
export const url=new URL("../icons/finance-commerce/money-currency/currency-dollar/currency-dollar-bold.svg?v=58a639563998eafdde390f5615f4eae8e14cbe808d552a67534ac95144a2b8ab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
