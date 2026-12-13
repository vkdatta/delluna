export const name="headlights-fill";
export const id="dl_a99c87486a3a4afcbd07";
export const url=new URL("../icons/transport/cars-road/headlights/headlights-fill.svg?v=3a83a7e4b00c3aa287fdb5a3e8bd514fcee875dd323223f9c23696a1ff9bd944",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
