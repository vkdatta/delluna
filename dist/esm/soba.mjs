export const name="soba";
export const id="dl_446a93b7fe79c7568491";
export const url=new URL("../icons/food-drink/food/soba/soba.svg?v=16d6b0e1c0822b4c4e5374f90cae239026dc1df7a618e99ffed4970a9bda6689",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
