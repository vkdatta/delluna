export const name="spatial-audio-fill";
export const id="dl_d34d5aceeceb45db9d8e";
export const url=new URL("../icons/media/audio-devices-volume/spatial-audio/spatial-audio-fill.svg?v=e175f1902d6dd55a6a10ce3483c31d0fb455d8e5a20153006861fde2763bc357",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
