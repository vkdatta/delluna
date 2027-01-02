export const name="sound-detection-glass-break";
export const id="dl_9a0f09b8d1790db1c92b";
export const url=new URL("../icons/media/music-audio/sound-detection-glass-break/sound-detection-glass-break.svg?v=9f3e3ac5fbf0c92f58b13dfed4de5abf44e242b29eb9e2406af7c6938e2a6f3b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
