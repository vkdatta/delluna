export const name="qr-code-duotone";
export const id="dl_d5036191952b4032a9ae";
export const url=new URL("../icons/finance-commerce/payments-cards/qr-code/qr-code-duotone.svg?v=4ebad3b0851e6acc3dc490560db7df97e57bd9f5eeae59bb601b7864add1bef1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
