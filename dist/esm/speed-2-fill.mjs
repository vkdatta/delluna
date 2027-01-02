export const name="speed-2-fill";
export const id="dl_a57806015af9ec372578";
export const url=new URL("../icons/data-charts/gauges-metrics/speed-2/speed-2-fill.svg?v=2fc0ecc31857b29e7fd67415757c2c981273eb39ad85df7cf8f891bc98352cfa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
