export const name="chart-area";
export const id="dl_438d9679f3ef43ffa61a";
export const url=new URL("../icons/data-charts/charts/chart-area/chart-area.svg?v=d53b75b5e8a90f3157df0c0a63fe958ee2699ce52fd511c41ee2726053723cf6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
