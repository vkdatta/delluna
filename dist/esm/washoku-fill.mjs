export const name="washoku-fill";
export const id="dl_3dc5c3b09840935858b6";
export const url=new URL("../icons/food-drink/food/washoku/washoku-fill.svg?v=df9c7e2be5d6c6bb9f5edb5bd64f4babb0a4748bdf2d8330f7dddeee8407bf9a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
