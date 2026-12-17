export const name="music-note-simple-fill";
export const id="dl_54447d87b39d44c5b525";
export const url=new URL("../icons/media/music-audio/music-note-simple/music-note-simple-fill.svg?v=929c4c4c0c3213c914e59e54d261f020310fc77cb19776626f199db26fd7d81a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
