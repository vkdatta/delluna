export const name="noise-control-on";
export const id="dl_a0a40507c4d533eb5de0";
export const url=new URL("../icons/media/audio-devices-volume/noise-control-on/noise-control-on.svg?v=08ad6ace3a3a366d5080680f28c691481506cc0fae622ef42cecbf6a105b6767",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
