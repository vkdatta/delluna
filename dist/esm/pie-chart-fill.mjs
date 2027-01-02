export const name="pie-chart-fill";
export const id="dl_e2d47340080ad8857a01";
export const url=new URL("../icons/food-drink/food/pie-chart/pie-chart-fill.svg?v=5194384cadd1e67adb785cdefb9a5a7511e50269d49aafedaf5fea9849ce9e0c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
