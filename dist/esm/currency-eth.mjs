export const name="currency-eth";
export const id="dl_1917cb72ccd643038956";
export const url=new URL("../icons/finance-commerce/money-currency/currency-eth/currency-eth.svg?v=da55a258a2ae41e7bbabad391e89abf6d8f42586236dc59514fd9145bd4d722b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
