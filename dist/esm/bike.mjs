export const name="bike";
export const id="dl_3d2a3a2ff05f4eed8394";
export const url=new URL("../icons/transport/bikes-scooters/bike/bike.svg?v=e00804511eba561ba133cbfe9d362a2f8c621f8ced123e60187aaf9f19387ec6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
