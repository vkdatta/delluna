export const name="meal-dinner-fill";
export const id="dl_6ead85378edb0feceec4";
export const url=new URL("../icons/food-drink/food/meal-dinner/meal-dinner-fill.svg?v=793dd4577ba310ffd7dc2a2c0be0a4d02ae619e13959cee921bececac2609338",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
