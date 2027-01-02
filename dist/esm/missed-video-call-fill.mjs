export const name="missed-video-call-fill";
export const id="dl_8fcb8053b9885d78b665";
export const url=new URL("../icons/media/video-cinema/missed-video-call/missed-video-call-fill.svg?v=b9285c1f3b937bfb5a42740c9098db7c75d004a0d392a9294ae8dc05ec7d3464",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
