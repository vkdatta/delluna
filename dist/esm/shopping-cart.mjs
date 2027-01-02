export const name="shopping-cart";
export const id="dl_de161194aac1aa51dfc7";
export const url=new URL("../icons/finance-commerce/shopping-retail/shopping-cart/shopping-cart.svg?v=073137119bcfc7c8520ef7c9c7a002dbfb5342149b557639e426804caf0b7857",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
