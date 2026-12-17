export const name="record_voice_over-fill";
export const id="dl_2b95574f880f52c52e34";
export const url=new URL("../icons/media/audio-devices-volume/record_voice_over/record_voice_over-fill.svg?v=b3acc9c361a2782a21663b2730a456dffb5ede4a208297b73fc0209270ae8b8f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
