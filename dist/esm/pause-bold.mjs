export const name="pause-bold";
export const id="dl_de8e2ee28672438f8f91";
export const url=new URL("../icons/media/playback-controls/pause/pause-bold.svg?v=0aa900d04cc01d716ecfb668cdc3e3f2bca7fe21a1faa80a11dc342440e22a47",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
