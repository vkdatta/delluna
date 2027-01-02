export const name="featured-video-fill";
export const id="dl_55cc303bcf42df608832";
export const url=new URL("../icons/media/video-cinema/featured-video/featured-video-fill.svg?v=2e7c941907afef1be6cb4b7df0e0f0c954ed05b0ce77e8843404bc1e14bb672c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
