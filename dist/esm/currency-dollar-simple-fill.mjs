export const name="currency-dollar-simple-fill";
export const id="dl_f3dd3ee771964e4b9f81";
export const url=new URL("../icons/finance-commerce/money-currency/currency-dollar-simple/currency-dollar-simple-fill.svg?v=e8f10f5cd1293c0bd4e446cd9a46f39d247fdcb7be7310d2d921a3060c915972",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
