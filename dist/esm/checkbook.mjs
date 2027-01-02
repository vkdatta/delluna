export const name="checkbook";
export const id="dl_f05ad394a96c98d44762";
export const url=new URL("../icons/finance-commerce/money-currency/checkbook/checkbook.svg?v=f05ad0b12d4dd1cb3ff010e143c46d04c65a3476d4c783935e473bf9c168fe2c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
