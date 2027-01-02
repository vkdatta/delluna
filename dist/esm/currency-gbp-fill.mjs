export const name="currency-gbp-fill";
export const id="dl_6269740e6dcf428092e4";
export const url=new URL("../icons/finance-commerce/money-currency/currency-gbp/currency-gbp-fill.svg?v=92b66a4c9c8efaa2a5855f4fde1a4ae75623cd50bd341811c293ff0b98110654",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
