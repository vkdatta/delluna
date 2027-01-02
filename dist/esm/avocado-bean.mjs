export const name="avocado-bean";
export const id="dl_d58c747b9e43b5a60dd9";
export const url=new URL("../icons/food-drink/food/avocado-bean/avocado-bean.svg?v=13341167b4a9979c8dc2afa7dde850ad528ccae4e65b4414f4b7abae953290ea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
