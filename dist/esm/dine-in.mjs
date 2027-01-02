export const name="dine-in";
export const id="dl_5e2077b41f812ebfbf40";
export const url=new URL("../icons/food-drink/food/dine-in/dine-in.svg?v=9b6f7bce6e1c4c3016086db4d3917cc94011a8521e17460ca926a5fbbd26c9e2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
