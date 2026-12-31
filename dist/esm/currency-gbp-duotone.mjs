export const name="currency-gbp-duotone";
export const id="dl_c5a3bb9400ba47d19926";
export const url=new URL("../icons/finance-commerce/money-currency/currency-gbp/currency-gbp-duotone.svg?v=33fa5ad5221dfa4d8e1d7088510d7821d9f60b9069facab7f01357d37492bcde",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
