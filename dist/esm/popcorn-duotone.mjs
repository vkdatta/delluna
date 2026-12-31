export const name="popcorn-duotone";
export const id="dl_69eda44fe86c4a7dbb43";
export const url=new URL("../icons/food-drink/food/popcorn/popcorn-duotone.svg?v=4bfde073a4ffb2af3a5aab7a6e2d1248ea4e65a4b239634b72a7ae80cf472565",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
