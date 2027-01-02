export const name="currency-ngn-thin";
export const id="dl_17297fa9d5f64df99fa2";
export const url=new URL("../icons/finance-commerce/money-currency/currency-ngn/currency-ngn-thin.svg?v=3e525be6b29872cc0a3f5604d92e4de936a669b781a536444dd997cca979b633",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
