export const name="currency-dollar-simple-bold";
export const id="dl_7f8667321e8140f6a2ea";
export const url=new URL("../icons/finance-commerce/money-currency/currency-dollar-simple/currency-dollar-simple-bold.svg?v=e15539711ccf8b1d7d231de2ba67ed5ed7c6a1a51df5718125a1db55d00540c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
