export const name="inventory-2-fill";
export const id="dl_911445dbd265d1a9bc07";
export const url=new URL("../icons/finance-commerce/shopping-retail/inventory-2/inventory-2-fill.svg?v=ec57aad6165e971db3721216da75d3bba495f5a6316ee5ee219fbbc97c74d79e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
