export const name="hangout-video";
export const id="dl_91591efbf99d2eaf69e4";
export const url=new URL("../icons/media/video-cinema/hangout-video/hangout-video.svg?v=3f881fb7540c533255dd1ce9311124ea170904e5c051282bfef45de7d1d03f39",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
