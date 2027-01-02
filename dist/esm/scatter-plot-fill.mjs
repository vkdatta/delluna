export const name="scatter-plot-fill";
export const id="dl_ff2b3a59f17b5770ae26";
export const url=new URL("../icons/data-charts/charts/scatter-plot/scatter-plot-fill.svg?v=cdc45172151d81c240a9510a1bf58e29fc12f2759303039e7dd897130ef1ea80",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
