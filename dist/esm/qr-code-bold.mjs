export const name="qr-code-bold";
export const id="dl_5fabf208b1a449018f53";
export const url=new URL("../icons/finance-commerce/payments-cards/qr-code/qr-code-bold.svg?v=e98a2a19ff836b57cf7af739e3884fa9420c01aa6ff5855b1930e822ae54bb96",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
