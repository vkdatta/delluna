export const name="keep_off";
export const id="dl_01282a899fd1a7a6b9d7";
export const url=new URL("../icons/symbols/ratings-favorites/keep_off/keep_off.svg?v=dd37dbda80097fdc4571f204daed52b4ac3521baa8ecb641434cbc821ff7b541",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
