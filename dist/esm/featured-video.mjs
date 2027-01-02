export const name="featured-video";
export const id="dl_401354509cca444ca74c";
export const url=new URL("../icons/media/video-cinema/featured-video/featured-video.svg?v=4671e5bdcff19ccd9720f8dce18cdbc069dc1740ca4b7dd5504f1005029e7b75",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
