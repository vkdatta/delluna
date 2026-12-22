export const name="room-service";
export const id="dl_40e2338e8fdc07cf26a1";
export const url=new URL("../icons/smart-home/doors-windows-furniture/room-service/room-service.svg?v=00831b2ee66d802592267f0ade2da2661d154836a23dc304dce944bd8ff2374a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
