export const name="perm-media";
export const id="dl_34d58f0d8d77f7271fb3";
export const url=new URL("../icons/media/video-cinema/perm-media/perm-media.svg?v=8674d7e6ee3d4cf5c47e7275dfd2e56acd1e4f6ae9b219cec94d2b23a294398f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
