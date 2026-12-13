export const name="album";
export const id="dl_fa97c99d8091423586ad";
export const url=new URL("../icons/media/music-audio/album/album.svg?v=6436449f06763b7d937e46a96c44296a876141b3e4965cdb8205f2ec4e82d0ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
