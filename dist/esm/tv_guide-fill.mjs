export const name="tv_guide-fill";
export const id="dl_2d2ee2c113ca7e209e39";
export const url=new URL("../icons/media/video-cinema/tv_guide/tv_guide-fill.svg?v=1b11aa52837ef39f6ef943f6ef47d153eac00442a68a81772b392d7ce61c3cbf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
