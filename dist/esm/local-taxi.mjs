export const name="local-taxi";
export const id="dl_6d6d11dcd4690cce6884";
export const url=new URL("../icons/transport/cars-road/local-taxi/local-taxi.svg?v=64c47352f343e2ea54e2659e26ed714a1da61405d895db958cf61a55e7c2394a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
