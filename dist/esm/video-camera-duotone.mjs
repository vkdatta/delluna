export const name="video-camera-duotone";
export const id="dl_8fd8c40dc8059fa3efbd";
export const url=new URL("../icons/media/video-cinema/video-camera/video-camera-duotone.svg?v=a4bcecf064f65c4b245c49f70f7c7988670c18f179505ad29e8208ebf5ba7e3b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
