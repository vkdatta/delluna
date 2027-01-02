export const name="inactive-order-fill";
export const id="dl_1c8fcbab9f834ae8a390";
export const url=new URL("../icons/finance-commerce/shopping-retail/inactive-order/inactive-order-fill.svg?v=e0944a541bdc06c6db2f900db9547102589ad7077d8a7b466a7bf0ea0e101db3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
