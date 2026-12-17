export const name="local_pizza";
export const id="dl_d796e0ffc454efd76351";
export const url=new URL("../icons/food-drink/food/local_pizza/local_pizza.svg?v=dcc55419287eeba98caf130df68321a47afe1b83ef7fa775bcf1becbfdc54e82",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
