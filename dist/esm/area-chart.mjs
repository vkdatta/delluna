export const name="area-chart";
export const id="dl_f1bb825fefd076cd8c7b";
export const url=new URL("../icons/data-charts/charts/area-chart/area-chart.svg?v=d546d5983637d9d04622652f54b6d2aa35071a6ecf2a63bcaae3ed88458476a9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
