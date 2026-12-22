export const name="music-notes-simple";
export const id="dl_4f8c9680c39e41c48da1";
export const url=new URL("../icons/media/music-audio/music-notes-simple/music-notes-simple.svg?v=ad193a25c4a8e72d544de545887cae39cf06f1a787882f2f6c7ebb03b547a5ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
