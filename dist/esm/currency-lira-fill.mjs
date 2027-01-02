export const name="currency-lira-fill";
export const id="dl_ba33c667e2fff15e1c77";
export const url=new URL("../icons/finance-commerce/money-currency/currency-lira/currency-lira-fill.svg?v=399a083701f1ca2403cadc220d3eda63c3e50ff8dfc3acc31e8d319e780ad068",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
