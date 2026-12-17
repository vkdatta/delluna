export const name="ear-slash-duotone";
export const id="dl_a90a1b2523b04446a146";
export const url=new URL("../icons/media/audio-devices-volume/ear-slash/ear-slash-duotone.svg?v=fd0717faba75cc297e170efd7010690b12e8f086007d1af083e6e23b633d1ede",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
