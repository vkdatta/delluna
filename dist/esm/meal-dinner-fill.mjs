export const name="meal-dinner-fill";
export const id="dl_6ead85378edb0feceec4";
export const url=new URL("../icons/food-drink/food/meal-dinner/meal-dinner-fill.svg?v=836e4aacc1a07092f2384f75a8b87466499da14903c8332b0c3e109b97b84f96",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
