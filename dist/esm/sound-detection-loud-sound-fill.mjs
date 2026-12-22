export const name="sound-detection-loud-sound-fill";
export const id="dl_d782148bc1bc7cec6c5d";
export const url=new URL("../icons/media/music-audio/sound-detection-loud-sound/sound-detection-loud-sound-fill.svg?v=010367ed8470ce571e9572496faa7d0c177308494817a139d8e5a28bb00ab395",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
