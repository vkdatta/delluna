export const name="music-4";
export const id="dl_cac6e68b47fd47279b41";
export const url=new URL("../icons/media/music-audio/music-4/music-4.svg?v=66aab6d91d2f0b959028f7ae0305f453fb27cb15a4abf584b0942f0d2353371b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
