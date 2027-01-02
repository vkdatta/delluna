export const name="soup-kitchen-fill";
export const id="dl_928141bbf5ebaf8f432f";
export const url=new URL("../icons/food-drink/food/soup-kitchen/soup-kitchen-fill.svg?v=ae1323944abcf6f419ba29f3ef900463a74a4f7a981d80288f9da0bea10c21d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
