export const name="barcode-fill";
export const id="dl_e6fbe92c6a1745ed92b7";
export const url=new URL("../icons/finance-commerce/payments-cards/barcode/barcode-fill.svg?v=58b41023c8d98edc3dd3a5dce4e70fc4d548082d5813c999d4ba2bbab0bb1299",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
