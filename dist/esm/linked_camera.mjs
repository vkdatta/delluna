export const name="linked_camera";
export const id="dl_0bb111d6463422e1c45e";
export const url=new URL("../icons/media/photography-camera/linked_camera/linked_camera.svg?v=5df0a26424a346051754622a29c37dd8da18701895e4041f6c5cb44650b7aadd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
