export const name="record-voice-over";
export const id="dl_c1c8efe174a7a564838b";
export const url=new URL("../icons/media/audio-devices-volume/record-voice-over/record-voice-over.svg?v=569d91dc8dcb5231ee4c315e2945e13f081dcd00da0fe75de8ad71281ac15145",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
