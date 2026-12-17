export const name="music-note";
export const id="dl_cbe2cbdf655c432eb346";
export const url=new URL("../icons/media/music-audio/music-note/music-note.svg?v=433d99d789fa7f1f43fe9e75e68eb3c546ef7ea7a4c6545c73f2f48f32f376fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
