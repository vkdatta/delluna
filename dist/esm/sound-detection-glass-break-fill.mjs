export const name="sound-detection-glass-break-fill";
export const id="dl_38a69c0b9f02e6caecae";
export const url=new URL("../icons/media/music-audio/sound-detection-glass-break/sound-detection-glass-break-fill.svg?v=bc3301e4fa9116e5cf5698103ea9314a55a6985328de9c13319899d531510f9f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
