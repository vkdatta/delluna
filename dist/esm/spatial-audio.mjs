export const name="spatial-audio";
export const id="dl_12b6a16f170aad74ad19";
export const url=new URL("../icons/media/audio-devices-volume/spatial-audio/spatial-audio.svg?v=05870b6656a098ff66a323d59a4a2ace39f69d864f52687cf91c6991800d76bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
