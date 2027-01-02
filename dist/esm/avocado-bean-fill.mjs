export const name="avocado-bean-fill";
export const id="dl_718a27b4ca1fd58380f6";
export const url=new URL("../icons/food-drink/food/avocado-bean/avocado-bean-fill.svg?v=067080ee23236bea128d321a785cc8e8bdfbd6ee8ea888a183fb34a19ef4f9f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
