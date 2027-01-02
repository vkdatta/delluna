export const name="sound-sampler-fill";
export const id="dl_290f87d5e41753d224ec";
export const url=new URL("../icons/media/music-audio/sound-sampler/sound-sampler-fill.svg?v=3ec85e2f10d06f7e32aa01f5e2f226ef9f52fa76974ec1393c9d6a2f3887da91",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
