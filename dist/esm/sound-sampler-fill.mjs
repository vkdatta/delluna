export const name="sound-sampler-fill";
export const id="dl_290f87d5e41753d224ec";
export const url=new URL("../icons/media/music-audio/sound-sampler/sound-sampler-fill.svg?v=180fb2723fb6e58c7148c74bf5409d2ece86102f38e7613c5bf9afeaba40fbc6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
