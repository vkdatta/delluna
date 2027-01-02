export const name="motion-photos-paused-fill";
export const id="dl_cd429a544da41cdaf0a9";
export const url=new URL("../icons/media/images-gallery/motion-photos-paused/motion-photos-paused-fill.svg?v=d6fda9260c344f71188e7ab993a0bc90f7426099d83d5cb4ddf2b3dff40bace4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
