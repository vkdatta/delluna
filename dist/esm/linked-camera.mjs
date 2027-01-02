export const name="linked-camera";
export const id="dl_0bb111d6463422e1c45e";
export const url=new URL("../icons/media/photography-camera/linked-camera/linked-camera.svg?v=4f3e1ed4b3f52896e717d90a1736517b210ef04b1514f06f4025bd13584fb5ee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
