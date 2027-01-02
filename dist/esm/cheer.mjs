export const name="cheer";
export const id="dl_3b8d02b41615b787301f";
export const url=new URL("../icons/food-drink/drinks/cheer/cheer.svg?v=2d64774774ea57a16c351aa2ab84304326e9da5317d39d94d89b9e07aa5d1cc6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
