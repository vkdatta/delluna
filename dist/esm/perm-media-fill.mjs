export const name="perm-media-fill";
export const id="dl_a29fac5eafae1bfbb198";
export const url=new URL("../icons/media/video-cinema/perm-media/perm-media-fill.svg?v=bc8dacff583cfd839ba481423544b9f37e062efed4687289937d4a5c16d05aff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
