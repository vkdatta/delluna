export const name="breakfast-dining";
export const id="dl_20581dc0d062c5152fc8";
export const url=new URL("../icons/food-drink/food/breakfast-dining/breakfast-dining.svg?v=4a35dfc2b6d8c4180d51031f347a93d3e3df3e03e75776bff2b759e86057fe0c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
