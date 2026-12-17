export const name="video_stable";
export const id="dl_db3d040de729e58b8cd3";
export const url=new URL("../icons/media/video-cinema/video_stable/video_stable.svg?v=560ec8bf59830741f3801a93f0672cf4f51169e67d1ed629ff8618a3e887004e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
