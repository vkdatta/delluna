export const name="currency-dollar";
export const id="dl_ff232ce2cd3346d0bf86";
export const url=new URL("../icons/finance-commerce/money-currency/currency-dollar/currency-dollar.svg?v=6520e0ca3d29f5a86f849fb9b00671f8180f7e8eb8efdcc1df47ab7b0e61d39c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
