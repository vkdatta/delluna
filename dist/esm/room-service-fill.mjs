export const name="room-service-fill";
export const id="dl_2b5dc892aeb12cf4ac90";
export const url=new URL("../icons/smart-home/doors-windows-furniture/room-service/room-service-fill.svg?v=e972076c8d5de4609a81613253a870554f47a2c346cc0927d81d3fcd8321592e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
