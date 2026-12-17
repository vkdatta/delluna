export const name="mic_external_off-fill";
export const id="dl_7e5bffdf13152c8a953d";
export const url=new URL("../icons/media/audio-devices-volume/mic_external_off/mic_external_off-fill.svg?v=506ca5ff89b5154247123e4356ef9cd3bbeceda0a3eb4a9bd9a162d94bccb385",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
