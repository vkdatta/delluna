export const name="credit-card";
export const id="dl_30fe094e0a0f43d6b8ce";
export const url=new URL("../icons/finance-commerce/payments-cards/credit-card/credit-card.svg?v=15aa383eedde1f3d95df3749b30ad1ba986f0522ef8784a68f9039f18efdc5eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
