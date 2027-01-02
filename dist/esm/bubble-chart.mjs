export const name="bubble-chart";
export const id="dl_a1ff72110389335b5429";
export const url=new URL("../icons/data-charts/charts/bubble-chart/bubble-chart.svg?v=fd1e110ef161470cb047393ec4922fbe34e0845c8da86cfc9ab0d03cdb197eec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
