export const name="soup-kitchen-fill";
export const id="dl_928141bbf5ebaf8f432f";
export const url=new URL("../icons/food-drink/food/soup-kitchen/soup-kitchen-fill.svg?v=9caf8bb3a23e1e8d7b7c6cd520c649684ac588ef2f7a100996ab1daa295e89d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
