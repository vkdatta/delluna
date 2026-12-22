export const name="disc-album";
export const id="dl_28c89dd81ac34fb3aaf1";
export const url=new URL("../icons/media/music-audio/disc-album/disc-album.svg?v=2f9c8c3f84938f29946e5b71ce8d7eead270ef73ee3be1f9651050d5ca2022ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
