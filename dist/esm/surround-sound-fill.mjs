export const name="surround-sound-fill";
export const id="dl_668325ee30ba374daec9";
export const url=new URL("../icons/media/music-audio/surround-sound/surround-sound-fill.svg?v=4e17d57b54ef74ef032288339d61907f317cf91fa9df90f573b89dce50d0e26d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
