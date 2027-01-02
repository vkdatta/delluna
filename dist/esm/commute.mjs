export const name="commute";
export const id="dl_da4321407152d63efacd";
export const url=new URL("../icons/transport/public-transit/commute/commute.svg?v=85b0d2a1881748186ba5c2311e1bbf109f9ccb53babcd3640c6863ea567247dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
