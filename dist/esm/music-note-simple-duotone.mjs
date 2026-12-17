export const name="music-note-simple-duotone";
export const id="dl_7a01e2a1878741369b50";
export const url=new URL("../icons/media/music-audio/music-note-simple/music-note-simple-duotone.svg?v=6acc11356dc20a0869bf062df9353481ce320426fa834df9e3cee35ae2eeffd2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
