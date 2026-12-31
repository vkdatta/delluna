export const name="currency-cny-light";
export const id="dl_89f62209b75d4c609d5e";
export const url=new URL("../icons/finance-commerce/money-currency/currency-cny/currency-cny-light.svg?v=247f9514cf3febfb37f454bc73928f4c51c19b21633e78fe111e2b95c116d245",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
