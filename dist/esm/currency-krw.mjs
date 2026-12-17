export const name="currency-krw";
export const id="dl_14d87bab18da456bb148";
export const url=new URL("../icons/finance-commerce/money-currency/currency-krw/currency-krw.svg?v=b318be1f8d876f4dd48f829606ef4fd5ad35cedbe5715ee8fd5967e69303a57f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
