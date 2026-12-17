export const name="money-wavy-duotone";
export const id="dl_e920bbb1a06e421faf25";
export const url=new URL("../icons/finance-commerce/money-currency/money-wavy/money-wavy-duotone.svg?v=91e7551b824e9a73f124c776ca533e90e9a47c3ab1aa0c103e53e702f3676fcc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
