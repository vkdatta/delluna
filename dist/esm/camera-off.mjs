export const name="camera-off";
export const id="dl_78ddd291385e49efa659";
export const url=new URL("../icons/media/photography-camera/camera-off/camera-off.svg?v=8124bb1b391ae1c3cd93397cb7fdf4b5ced6084bcd55c8c40924321337811eef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
