export const name="sound-detection-loud-sound";
export const id="dl_c270660abece75101013";
export const url=new URL("../icons/media/music-audio/sound-detection-loud-sound/sound-detection-loud-sound.svg?v=16a27b7c410a52069f2504e581b10bd5f09ca7bcfdb50304c60e0d25db64f2ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
