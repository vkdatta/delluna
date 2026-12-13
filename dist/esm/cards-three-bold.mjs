export const name="cards-three-bold";
export const id="dl_26646616b8084b778102";
export const url=new URL("../icons/finance-commerce/payments-cards/cards-three/cards-three-bold.svg?v=bb69a756ae3a7821b8ef6c1d62a04d7fd0d0aa06140dfd3775f1fcd2e62fd6a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
