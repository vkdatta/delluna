export const name="inactive-order";
export const id="dl_2099d9f02d02354289ad";
export const url=new URL("../icons/finance-commerce/shopping-retail/inactive-order/inactive-order.svg?v=73a02ed23ca489d4f2a89211761c0761cae6a0c9387fc0dbd64106688d8e5176",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
