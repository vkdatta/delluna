export const name="camera-rotate-light";
export const id="dl_1b9c886d4e3d4d96b072";
export const url=new URL("../icons/media/photography-camera/camera-rotate/camera-rotate-light.svg?v=09a5b1b029fd181dd45afc0b2da556c9be008f333e6f954441caf08be5e72c6e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
