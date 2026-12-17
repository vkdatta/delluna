export const name="currency_rupee_circle";
export const id="dl_6c376aca3ca5779b251f";
export const url=new URL("../icons/finance-commerce/money-currency/currency_rupee_circle/currency_rupee_circle.svg?v=43d8d0da68ad21639315f36a2c3749ab4127ad91db6cfabef2b3dbf9bf4d9e39",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
