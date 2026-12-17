export const name="camera-slash-fill";
export const id="dl_22482a9fbf3547f6b984";
export const url=new URL("../icons/media/photography-camera/camera-slash/camera-slash-fill.svg?v=b916ee2465aa71790d3984f1046d0ebcaf285402648391b46eb83916038bed93",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
