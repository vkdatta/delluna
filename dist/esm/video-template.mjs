export const name="video-template";
export const id="dl_477d0a0a17805aaff8a8";
export const url=new URL("../icons/media/video-cinema/video-template/video-template.svg?v=b093d2e06e1ad93c21508abf1d2946a28621fde402a908fae4146d9e513e433b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
