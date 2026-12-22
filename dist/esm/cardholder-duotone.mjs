export const name="cardholder-duotone";
export const id="dl_60bb83cb6ef540a882a1";
export const url=new URL("../icons/finance-commerce/payments-cards/cardholder/cardholder-duotone.svg?v=98a2d4cf58b2314b3880d69cb77729999617bdf75e9457a188514b73dba3f3c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
