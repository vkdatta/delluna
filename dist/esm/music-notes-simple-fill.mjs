export const name="music-notes-simple-fill";
export const id="dl_703d97ac5d8d457e94a9";
export const url=new URL("../icons/media/music-audio/music-notes-simple/music-notes-simple-fill.svg?v=7f1186e18ff896cfae716b22952ad8d8f11f8ab274e8bc4576b789a4d923ed08",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
