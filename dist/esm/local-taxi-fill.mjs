export const name="local-taxi-fill";
export const id="dl_d53495112d3f6c0cc9e6";
export const url=new URL("../icons/transport/cars-road/local-taxi/local-taxi-fill.svg?v=527223e99ddf9a4715f79fac9431464c6aef9c65dd200cc4c0a6c9b6cdc82164",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
