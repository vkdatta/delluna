export const name="edit-audio-fill";
export const id="dl_5d3a6cfc5a1922c3b0c3";
export const url=new URL("../icons/media/music-audio/edit-audio/edit-audio-fill.svg?v=793dcf3432877a2217b2e0a73164627b516779c9d3307348869e58768c848b55",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
