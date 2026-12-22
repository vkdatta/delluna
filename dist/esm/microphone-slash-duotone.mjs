export const name="microphone-slash-duotone";
export const id="dl_8bc479359d8446bcb2c6";
export const url=new URL("../icons/media/audio-devices-volume/microphone-slash/microphone-slash-duotone.svg?v=68a580a7042c6d1f2a4830c788b35f47c5a063a43d204977c71398b402f69e6e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
