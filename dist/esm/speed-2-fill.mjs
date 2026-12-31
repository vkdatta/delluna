export const name="speed-2-fill";
export const id="dl_a57806015af9ec372578";
export const url=new URL("../icons/data-charts/gauges-metrics/speed-2/speed-2-fill.svg?v=ad6126654086d3027d99befccfca6fc38e3ebc47de5753de49441864bb4697b7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
