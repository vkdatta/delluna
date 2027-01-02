export const name="speed-3";
export const id="dl_5c5ddddf750a01734e0f";
export const url=new URL("../icons/data-charts/gauges-metrics/speed-3/speed-3.svg?v=c99ffa1b0564201b8beca7d7917a66021aad67c610abc4d22a6d7bf3b433b120",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
