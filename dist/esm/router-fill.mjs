export const name="router-fill";
export const id="dl_e4ba48174ffaae1030fa";
export const url=new URL("../icons/mobile/connectivity/router/router-fill.svg?v=6715b4d9c3983da0f4a1a5aebb7f213687b9da51211beace4ed23bb57aa5e506",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
