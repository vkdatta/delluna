export const name="connected-tv";
export const id="dl_043c4abea0c1b68d1c1a";
export const url=new URL("../icons/media/video-cinema/connected-tv/connected-tv.svg?v=2a775da3d33c77665e5d9953925ee57b4fee66b8422447d5f6910d67ca5da349",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
