export const name="cardholder-bold";
export const id="dl_9996fd3f48bc45f58f27";
export const url=new URL("../icons/finance-commerce/payments-cards/cardholder/cardholder-bold.svg?v=2cf77fc1746d4a1b1e254c8a0c3d4ed35db9e14011914ec2cd6cdc82e52d50a4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
