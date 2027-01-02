export const name="photo";
export const id="dl_35e8f315e7487c3f8c0c";
export const url=new URL("../icons/media/images-gallery/photo/photo.svg?v=1052c7d9aac76418b40c225d92c8ca17d3ad5b64621e7a3b3f59bc1edec261a3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
