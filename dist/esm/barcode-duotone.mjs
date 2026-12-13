export const name="barcode-duotone";
export const id="dl_24fe801fbfc4429b9bdc";
export const url=new URL("../icons/finance-commerce/payments-cards/barcode/barcode-duotone.svg?v=e08ac99f34a88c4047e8aa4014594cada2e7391723ea193ae0eda8ede4e5d574",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
