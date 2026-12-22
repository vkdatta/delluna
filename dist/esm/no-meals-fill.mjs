export const name="no-meals-fill";
export const id="dl_91191dc81cde3c3c5127";
export const url=new URL("../icons/food-drink/food/no-meals/no-meals-fill.svg?v=6c120bff40b5e40dd66afab6ddf0d2915bb644dd67d08066c94861a9d7633669",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
