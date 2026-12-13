export const name="avocado-thin";
export const id="dl_5708255060284decb9b2";
export const url=new URL("../icons/food-drink/food/avocado/avocado-thin.svg?v=a79c8c19deaabfd45d2738e566095a149301cc34e872eac10d4e16c6bb799c7d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
