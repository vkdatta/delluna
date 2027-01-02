export const name="sound-detection-glass-break-fill";
export const id="dl_38a69c0b9f02e6caecae";
export const url=new URL("../icons/media/music-audio/sound-detection-glass-break/sound-detection-glass-break-fill.svg?v=2c29c213355ab62a140f62aaec63e8ead4d639d3ea1ed3ca6bc994c74bdc91bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
