export const name="money_range";
export const id="dl_6d4c3106fd5a681db481";
export const url=new URL("../icons/finance-commerce/money-currency/money_range/money_range.svg?v=8f3184e9eec11b30daee36bc999f159cefbc65ae99b18ac43bd19a2010b420d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
