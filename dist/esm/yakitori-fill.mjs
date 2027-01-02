export const name="yakitori-fill";
export const id="dl_5724092c012559f22998";
export const url=new URL("../icons/food-drink/food/yakitori/yakitori-fill.svg?v=acba365776e79fadb3657924f79726be917e98aebb58f46e428b29067d6d3b4e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
