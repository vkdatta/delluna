export const name="audio-lines-off";
export const id="dl_39add77bd9584f2eb0a8";
export const url=new URL("../icons/media/music-audio/audio-lines-off/audio-lines-off.svg?v=18c8189353de68308e4247b0a069adb0514cb30d3e7bf702d5c7b1a5bfdd7661",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
