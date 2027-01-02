export const name="inventory-2";
export const id="dl_519682a224a0ae1ccda1";
export const url=new URL("../icons/finance-commerce/shopping-retail/inventory-2/inventory-2.svg?v=1e8f406cbdd725de738968a5a36b4bc347d14b9fd8cdd8b10a8edfa59d724b3f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
