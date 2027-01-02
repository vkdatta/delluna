export const name="local-pizza";
export const id="dl_d796e0ffc454efd76351";
export const url=new URL("../icons/food-drink/food/local-pizza/local-pizza.svg?v=eeba3183e9286b7d85ce86216a41c0da915735f3e51a6ad12b348dd36d83d70e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
