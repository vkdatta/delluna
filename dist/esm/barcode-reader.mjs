export const name="barcode-reader";
export const id="dl_640ae2ca58c0e020a474";
export const url=new URL("../icons/finance-commerce/payments-cards/barcode-reader/barcode-reader.svg?v=b80d02e255dd6ec64eec496744ea6def122b01b347de256294a0036ae92433d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
