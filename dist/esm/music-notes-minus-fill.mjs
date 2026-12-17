export const name="music-notes-minus-fill";
export const id="dl_cde615f26a1d4fccaf24";
export const url=new URL("../icons/media/music-audio/music-notes-minus/music-notes-minus-fill.svg?v=4eea1f167d6e838b12583a5f32bf228d3f6f986d52c6c4f0000480dfd6b0d5da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
