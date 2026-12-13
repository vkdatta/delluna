export const name="music-notes-simple-thin";
export const id="dl_b6ad9ccbf3b94abd93e5";
export const url=new URL("../icons/media/music-audio/music-notes-simple/music-notes-simple-thin.svg?v=8ed118b823302fef42dfbf799433b360383fea618c469fd07963859d6a97c2f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
