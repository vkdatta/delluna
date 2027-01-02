export const name="room-service";
export const id="dl_40e2338e8fdc07cf26a1";
export const url=new URL("../icons/smart-home/doors-windows-furniture/room-service/room-service.svg?v=73eca9e1f22cb567b5b6d09e9ee57d2cd12a69bc3cc4d1cd36b47c72cd3d927e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
