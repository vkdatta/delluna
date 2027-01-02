export const name="barcode-reader-fill";
export const id="dl_43c3dc9be161a218227e";
export const url=new URL("../icons/finance-commerce/payments-cards/barcode-reader/barcode-reader-fill.svg?v=6d5533b835c331c5c4e48eec6a4d8b5da6608e692f3491bb0453b6574aff51b1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
