export const name="stacked-bar-chart-fill";
export const id="dl_6eafce6aabca236446ad";
export const url=new URL("../icons/data-charts/charts/stacked-bar-chart/stacked-bar-chart-fill.svg?v=f68cc90f1578be22a84a4f4b8f135f1b962e23f27de1b999e36c25223e7b25be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
