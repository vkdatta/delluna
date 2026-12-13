export const name="qr-code-fill";
export const id="dl_7faae22a07984e88ade0";
export const url=new URL("../icons/finance-commerce/payments-cards/qr-code/qr-code-fill.svg?v=4378bd504fbb40018f35d9605284b3d620b46ac8a7cea0e6624617c4a64231a5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
