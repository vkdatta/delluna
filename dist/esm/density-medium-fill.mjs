export const name="density-medium-fill";
export const id="dl_39dda1e426e2ce4579d3";
export const url=new URL("../icons/data-charts/gauges-metrics/density-medium/density-medium-fill.svg?v=ac7f2dbfd0e2050f77af7eacce4439fbd6a3d4d723e224b49913df6fbd34c3d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
