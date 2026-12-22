export const name="settings-voice";
export const id="dl_93c7ffd98fb0aa8272a0";
export const url=new URL("../icons/media/audio-devices-volume/settings-voice/settings-voice.svg?v=abfc9719ae6e4fd15ff517061354fdccff86b57fdec6cb86691d0c73f0baa612",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
