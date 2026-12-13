export const name="volume-x";
export const id="dl_c19485dd5d204779a8d1";
export const url=new URL("../icons/media/audio-devices-volume/volume-x/volume-x.svg?v=59ceeb0d23517620ce478d7b88bea1096097d1825d971b04ad45e8679eb06833",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
