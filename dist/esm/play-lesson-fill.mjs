export const name="play-lesson-fill";
export const id="dl_11f20291096cf9990fb3";
export const url=new URL("../icons/media/video-cinema/play-lesson/play-lesson-fill.svg?v=72b124d2f0ab403d3853605493f98403805ce4c9f7736b631150bc05b66c3e90",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
