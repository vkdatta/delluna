export const name="tapas-fill";
export const id="dl_461cd86f4181a87f6f5b";
export const url=new URL("../icons/food-drink/food/tapas/tapas-fill.svg?v=e9bc100cc57ff094d3f0cc61a4126009dd7c70b2501fedabeaef90b85e394a10",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
