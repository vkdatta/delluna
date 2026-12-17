export const name="spatial_audio_off-fill";
export const id="dl_608d2bb8f58734d65ac7";
export const url=new URL("../icons/media/audio-devices-volume/spatial_audio_off/spatial_audio_off-fill.svg?v=66f1045128f6d11c738f7b0f951bf189d1cf85c9bccd1bd326754d017004edff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
