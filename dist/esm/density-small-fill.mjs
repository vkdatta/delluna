export const name="density-small-fill";
export const id="dl_10e0b13410def158642d";
export const url=new URL("../icons/data-charts/gauges-metrics/density-small/density-small-fill.svg?v=b9209f6b5da68955b5f2996cf04ff5e0aa9d0c9015eb9eb5ae9f6b879d789d00",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
