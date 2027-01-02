export const name="money-bag-fill";
export const id="dl_de4b0c0d796f6d3bb3ec";
export const url=new URL("../icons/finance-commerce/money-currency/money-bag/money-bag-fill.svg?v=7750786f699b6dfbe4b61fae55a6d7affbf3c6e91edb1525295f1a6ef8c97f2c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
