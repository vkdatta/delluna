export const name="credit-card-x";
export const id="dl_e406894cf4b248658313";
export const url=new URL("../icons/finance-commerce/payments-cards/credit-card-x/credit-card-x.svg?v=f8e7662be20eddfd36c9fb422c7e1143c0300202e19fb946b8f3ae5196e3694c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
