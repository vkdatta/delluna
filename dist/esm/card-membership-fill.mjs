export const name="card-membership-fill";
export const id="dl_f5da389ee109dde65c0c";
export const url=new URL("../icons/finance-commerce/payments-cards/card-membership/card-membership-fill.svg?v=ddda39bef0bdb7f31e051937066d0a247bd104a1f10058672977832c7afdc264",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
