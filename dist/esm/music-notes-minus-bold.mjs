export const name="music-notes-minus-bold";
export const id="dl_e1484f6744ac45f8979e";
export const url=new URL("../icons/media/music-audio/music-notes-minus/music-notes-minus-bold.svg?v=5771368cd20fbcf04dc3c204dc3ba8c325d12405fcf0f28c92bfd762a6f3adab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
