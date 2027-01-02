export const name="speed-3-fill";
export const id="dl_eb5a3ca000515763ed67";
export const url=new URL("../icons/data-charts/gauges-metrics/speed-3/speed-3-fill.svg?v=6345e7e2ea55016dd187f26c3921e3ae5b93be3def99579a057d36c6c53e273a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
