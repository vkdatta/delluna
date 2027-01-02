export const name="nest-multi-room-fill";
export const id="dl_29255e42b648500b407a";
export const url=new URL("../icons/smart-home/nest-devices/nest-multi-room/nest-multi-room-fill.svg?v=92ed0d7195c29fac10ce8a89d744068825e211ef4ec28d045abd126633d031c6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
