export const name="currency-dollar-light";
export const id="dl_4cf37938cada44f0a25f";
export const url=new URL("../icons/finance-commerce/money-currency/currency-dollar/currency-dollar-light.svg?v=ed1252b23c1d8d4d61e3de69e65b399aad735b2e1ab6e2cf992aab1c23046969",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
