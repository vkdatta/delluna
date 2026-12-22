export const name="order-play";
export const id="dl_49f0d8d4945234068b01";
export const url=new URL("../icons/finance-commerce/shopping-retail/order-play/order-play.svg?v=d822bd4bb454cae593b848224e4f280920146f55a842fe09aa81a7fca099eda4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
