export const name="speech-to-text-2";
export const id="dl_d86da12449d487d54c22";
export const url=new URL("../icons/media/audio-devices-volume/speech-to-text-2/speech-to-text-2.svg?v=ae84bd3c0e5ee9bf2d3e0a77a2c45e1bf487db3ca3e2eba8899faace9da9464f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
