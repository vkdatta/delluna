export const name="film-strip-fill";
export const id="dl_2e95cdb5b8bc4b43b31d";
export const url=new URL("../icons/media/video-cinema/film-strip/film-strip-fill.svg?v=aae7abd682bd0985d015c90cd952e5fdb667c5c5e23a3494b30b422a6ab5ef5b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
