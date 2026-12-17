export const name="slow_motion_video-fill";
export const id="dl_7cc91a2e55c833694062";
export const url=new URL("../icons/media/video-cinema/slow_motion_video/slow_motion_video-fill.svg?v=e1cde8cb35266e5850c8f1d1165d592c421e82449b2a8b7afc5f87e4a58badea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
