export const name="soup-kitchen";
export const id="dl_6dd1ecba460afac5d996";
export const url=new URL("../icons/food-drink/food/soup-kitchen/soup-kitchen.svg?v=1342c411ffc09f432ad78124eb7486132047487210cd55631cfdcd2eca11bb9e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
