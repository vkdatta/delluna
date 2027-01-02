export const name="camera-video-fill";
export const id="dl_93505117aa15b32eef98";
export const url=new URL("../icons/media/photography-camera/camera-video/camera-video-fill.svg?v=eeda30660bbe097b23c292bbd6e3294542339e9f4f804dbccc4566d8deea0341",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
