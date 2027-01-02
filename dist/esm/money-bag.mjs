export const name="money-bag";
export const id="dl_41f9a359dc6712660bce";
export const url=new URL("../icons/finance-commerce/money-currency/money-bag/money-bag.svg?v=3199cf13656d147404f0d851093942d508f7f8deda179ffa6d76d43f69234a06",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
