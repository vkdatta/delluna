export const name="camera-roll-fill";
export const id="dl_9a4174fa87dcf02f96e9";
export const url=new URL("../icons/media/photography-camera/camera-roll/camera-roll-fill.svg?v=8409ba6400a84b6c9ad3e10a9f5e672e9ff1189698d4f1a7bb2d21aabed5ae93",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
