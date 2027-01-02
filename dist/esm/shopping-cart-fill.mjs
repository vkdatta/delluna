export const name="shopping-cart-fill";
export const id="dl_83813685679875bac08d";
export const url=new URL("../icons/finance-commerce/shopping-retail/shopping-cart/shopping-cart-fill.svg?v=8ebf7f69ab6dda60c23fc2ce6558865ba23b7c25b367306b00291b502280eb78",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
