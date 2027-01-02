export const name="audio-video-receiver-fill";
export const id="dl_548239b38a65e24acdbc";
export const url=new URL("../icons/media/music-audio/audio-video-receiver/audio-video-receiver-fill.svg?v=05ad92242c3786d343ae1010dd5a366220b92162bb882667761a5cc3854ff7ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
