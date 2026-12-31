export const name="currency-kzt-duotone";
export const id="dl_6758cd25cac24f5593f6";
export const url=new URL("../icons/finance-commerce/money-currency/currency-kzt/currency-kzt-duotone.svg?v=60a46b752e1836ea05cfd46105229f63fc6faf4065f963ec9c45da70629b6d96",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
