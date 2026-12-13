export const name="music-notes-plus";
export const id="dl_a7d72c8698864c87b262";
export const url=new URL("../icons/media/music-audio/music-notes-plus/music-notes-plus.svg?v=e29d75af79f776df627c300ca38be15f6cd44b00e58e8e095680668733a56523",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
