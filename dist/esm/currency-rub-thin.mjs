export const name="currency-rub-thin";
export const id="dl_635c87a5f1144ea88346";
export const url=new URL("../icons/finance-commerce/money-currency/currency-rub/currency-rub-thin.svg?v=9352b2e66d86cdd9765fe1d9ae248658d8897ac5ce9826928a175b892218533b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
