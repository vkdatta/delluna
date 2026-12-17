export const name="beer-stein-bold";
export const id="dl_4ffc7ca1266046c2a722";
export const url=new URL("../icons/food-drink/drinks/beer-stein/beer-stein-bold.svg?v=cf38d4421768fd9a275dc38f374ac28f0e33d748e9edd7afe83dfe3b81c5725f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
