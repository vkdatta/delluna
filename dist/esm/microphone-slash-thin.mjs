export const name="microphone-slash-thin";
export const id="dl_a19163dfc5554f24877d";
export const url=new URL("../icons/media/audio-devices-volume/microphone-slash/microphone-slash-thin.svg?v=fb3bc466cdfa964ced4dd48c8911fc2fbb50c25bff30c1b125fc888fc83d2a14",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
