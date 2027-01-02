export const name="chart-scatter-fill";
export const id="dl_130e0e9a41d94185953f";
export const url=new URL("../icons/data-charts/charts/chart-scatter/chart-scatter-fill.svg?v=0db0a428cb9b066723c5716f5442c8b78b0572f16ed5c76f04d443fb8ba16b86",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
