export const name="music-notes-plus-fill";
export const id="dl_f6ffc4a7637948bc9d58";
export const url=new URL("../icons/media/music-audio/music-notes-plus/music-notes-plus-fill.svg?v=0ea0657b387b19473bc5697adadfad75f8fa04421eefa497816f01f8c7de09d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
