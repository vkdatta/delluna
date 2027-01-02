export const name="speed-fill";
export const id="dl_9f86e7d41c3ab430009d";
export const url=new URL("../icons/data-charts/gauges-metrics/speed/speed-fill.svg?v=503417127885de1c4ee2965e68430aa44ab5f3baf17a6d7c93b30424728c8f8f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
