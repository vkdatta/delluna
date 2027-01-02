export const name="point-of-sale-fill";
export const id="dl_795ec4362244d5bad4f7";
export const url=new URL("../icons/finance-commerce/payments-cards/point-of-sale/point-of-sale-fill.svg?v=fc971b43bd88720a59ea5e08e05e4be7f7bfb5254c5a44cc837fe469e3eb4b22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
