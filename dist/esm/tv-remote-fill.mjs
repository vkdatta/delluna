export const name="tv-remote-fill";
export const id="dl_031065c851383d479190";
export const url=new URL("../icons/media/video-cinema/tv-remote/tv-remote-fill.svg?v=e269b3eacef16c6db33c568571759b6a002c1006064d5959543f60779fb2905d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
