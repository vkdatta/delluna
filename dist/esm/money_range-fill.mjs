export const name="money_range-fill";
export const id="dl_c60312d6db4245dcff68";
export const url=new URL("../icons/finance-commerce/money-currency/money_range/money_range-fill.svg?v=f02e3bbf965a1adcf8608bfa3e486cbda3cb9c3ec36760bcf5eff8aa293e89e6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
