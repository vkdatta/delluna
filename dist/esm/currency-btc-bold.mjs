export const name="currency-btc-bold";
export const id="dl_b76d4c9b813047048a54";
export const url=new URL("../icons/finance-commerce/money-currency/currency-btc/currency-btc-bold.svg?v=73b7a415c7cbe764cc5475bb5bd526597b9f16b8f4d76c8339d5e1e10707e1e3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
