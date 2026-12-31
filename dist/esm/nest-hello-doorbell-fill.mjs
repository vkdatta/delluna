export const name="nest-hello-doorbell-fill";
export const id="dl_5c1c66f37f114fb4c525";
export const url=new URL("../icons/smart-home/nest-devices/nest-hello-doorbell/nest-hello-doorbell-fill.svg?v=02f27bfaa71ccac919b67f99886e9866f5bcdfd2489c0ed6411da6e5b012c576",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
