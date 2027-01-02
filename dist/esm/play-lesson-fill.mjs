export const name="play-lesson-fill";
export const id="dl_11f20291096cf9990fb3";
export const url=new URL("../icons/media/video-cinema/play-lesson/play-lesson-fill.svg?v=05f1d156dcf5e118647841a70ae8e9175b060f8e193d5cfd035cc5e8e1bcafb3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
