export const name="shopping-bag-speed-fill";
export const id="dl_8e712d08a647937e58cc";
export const url=new URL("../icons/finance-commerce/shopping-retail/shopping-bag-speed/shopping-bag-speed-fill.svg?v=4e1605d7cd970a0fe26b1b7a42fb6c07c558bdd1c25daab95ba9f0aa30207bdd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
