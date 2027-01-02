export const name="circle-gauge";
export const id="dl_98fcfff312d34d87b4ca";
export const url=new URL("../icons/data-charts/gauges-metrics/circle-gauge/circle-gauge.svg?v=e05347507675d218f513d48f4ed5c4b361e88e103d6a699eb798f1d1c96a9031",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
