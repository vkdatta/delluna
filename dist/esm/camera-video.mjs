export const name="camera-video";
export const id="dl_c881640a3faeca106171";
export const url=new URL("../icons/media/photography-camera/camera-video/camera-video.svg?v=27aac24feb9da58d1f2a8d5b70e8143d15fdc884ca155e74df8310731c89b76c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
