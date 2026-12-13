export const name="no_food";
export const id="dl_7246feb443e20559eace";
export const url=new URL("../icons/food-drink/food/no_food/no_food.svg?v=530d88ba79f10f7126d71981bf0420b8cd02689fba19b3ac07d6e7368a11036e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
