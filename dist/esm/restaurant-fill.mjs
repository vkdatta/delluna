export const name="restaurant-fill";
export const id="dl_0310fe543a03b3a8a9cd";
export const url=new URL("../icons/food-drink/food/restaurant/restaurant-fill.svg?v=50c93f5085b3ed8578218eaead4d61d9a97b9cbc2188ed96b86170035ec55b34",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
