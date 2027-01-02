export const name="currency-franc";
export const id="dl_b2ad66932326fe9d5efe";
export const url=new URL("../icons/finance-commerce/money-currency/currency-franc/currency-franc.svg?v=6067c61580381008c39a34a69d738c10c2f72460f6086986da070dcf5d3cb857",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
