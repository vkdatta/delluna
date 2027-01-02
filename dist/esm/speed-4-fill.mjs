export const name="speed-4-fill";
export const id="dl_e9ade74c251983752f26";
export const url=new URL("../icons/data-charts/gauges-metrics/speed-4/speed-4-fill.svg?v=3beff6c21b2acd9ba53f94b69d4186aeec34ea301cca1055f59bf2b86c49f3ea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
