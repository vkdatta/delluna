export const name="currency-cny-thin";
export const id="dl_675d35cb694740789516";
export const url=new URL("../icons/finance-commerce/money-currency/currency-cny/currency-cny-thin.svg?v=2c7d0aac68659f63df54846e167f1165a657e85625b4f7a17d89e9ce23464b5f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
