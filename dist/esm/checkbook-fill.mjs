export const name="checkbook-fill";
export const id="dl_bf6bd9aa3013c8aa4166";
export const url=new URL("../icons/finance-commerce/money-currency/checkbook/checkbook-fill.svg?v=0fe007e419b0ffcb06730e17738b41225368182a526d6c9792dc43f4b5ff4be5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
