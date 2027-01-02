export const name="pie-chart";
export const id="dl_3fcbf1f8815e412e0a65";
export const url=new URL("../icons/food-drink/food/pie-chart/pie-chart.svg?v=45cf6e2b9c6bd3143a8b14dcf43510b5b54982bb1ea375170c2e12eff88a3782",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
