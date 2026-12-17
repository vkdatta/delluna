export const name="pizza-fill";
export const id="dl_80d7a06ee83b492c8750";
export const url=new URL("../icons/food-drink/food/pizza/pizza-fill.svg?v=a35298a31e8756833ed41827fb7e8397cb56c91d23936490678b3a4aae6ca583",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
