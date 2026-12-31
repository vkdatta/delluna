export const name="gauge-duotone";
export const id="dl_9539fd5a981d4907b57a";
export const url=new URL("../icons/data-charts/gauges-metrics/gauge/gauge-duotone.svg?v=c83d8964e6b998b89055448db702aa3c7dd8784063a5e786aad42ca02f9eb74d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
