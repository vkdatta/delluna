export const name="video-off";
export const id="dl_11da604534c84aa59087";
export const url=new URL("../icons/media/video-cinema/video-off/video-off.svg?v=a53f870473d933f74fb6e3c1ff30930836920dda652865ef0291df324b57d0b4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
