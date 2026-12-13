export const name="credit-card-check";
export const id="dl_6062cadcc9f04d34bf45";
export const url=new URL("../icons/finance-commerce/payments-cards/credit-card-check/credit-card-check.svg?v=1f919a33323223042bb40ac69fcbf98c304ec4759535a4b6a3b15ba450eb2e32",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
