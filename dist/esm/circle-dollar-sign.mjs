export const name="circle-dollar-sign";
export const id="dl_ef1c0fcacdc94e969ca1";
export const url=new URL("../icons/finance-commerce/money-currency/circle-dollar-sign/circle-dollar-sign.svg?v=cb5d21830a9bf2e2fc12e36238b672ccfc8b6050d5ccddf0ae9605ffb7e77e9f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
