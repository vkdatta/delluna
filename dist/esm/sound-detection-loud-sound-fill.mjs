export const name="sound-detection-loud-sound-fill";
export const id="dl_d782148bc1bc7cec6c5d";
export const url=new URL("../icons/media/music-audio/sound-detection-loud-sound/sound-detection-loud-sound-fill.svg?v=f94305b0361631a653f0066d0b73aeb260c6056d753cb5e1c1980f556c75fe1e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
