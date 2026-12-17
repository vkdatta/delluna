export const name="camera_indoor-fill";
export const id="dl_342784359a964e9e8a4a";
export const url=new URL("../icons/media/photography-camera/camera_indoor/camera_indoor-fill.svg?v=4a44da4334392fda5bc9444b9d41e7bc2069cbfcee5c1e4e068f58e9fc78d245",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
