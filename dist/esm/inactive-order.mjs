export const name="inactive-order";
export const id="dl_2099d9f02d02354289ad";
export const url=new URL("../icons/finance-commerce/shopping-retail/inactive-order/inactive-order.svg?v=419cba0addca10564dab554452db419f85a220b2cb358d240eb5269c3885703f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
