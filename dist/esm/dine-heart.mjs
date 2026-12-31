export const name="dine-heart";
export const id="dl_bd5b9d8817868d60c252";
export const url=new URL("../icons/food-drink/food/dine-heart/dine-heart.svg?v=536583764028de0518803cf2670e17465b681f83220aff40382b89e00bc65f01",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
