export const name="money-bag";
export const id="dl_41f9a359dc6712660bce";
export const url=new URL("../icons/finance-commerce/money-currency/money-bag/money-bag.svg?v=bfa84a2c0b9cb9502e1a8a7b9bdf40dd9049a37651407721a9d44ea3fee5bc33",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
