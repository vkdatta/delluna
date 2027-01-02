export const name="basket-thin";
export const id="dl_47de469136854ba58014";
export const url=new URL("../icons/finance-commerce/shopping-retail/basket/basket-thin.svg?v=f2fec81f1904219a0f33b0f1daefe31e776739b5d8de2e116e6ab31fd1369e2c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
