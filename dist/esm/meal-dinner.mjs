export const name="meal-dinner";
export const id="dl_d67e1fc5d76d988e99c0";
export const url=new URL("../icons/food-drink/food/meal-dinner/meal-dinner.svg?v=dad9281df61ee496cb9391ac360b012bb4776d7157501ad524dd75ff7f5b2dc3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
