export const name="carrot";
export const id="dl_0fea61e868384822bd1f";
export const url=new URL("../icons/food-drink/food/carrot/carrot.svg?v=c626b68457781a67f26dffc9b5c92ff1c7fc00182b07ed582d3f7d9b34d08655",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
