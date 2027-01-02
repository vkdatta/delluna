export const name="voice-selection-fill";
export const id="dl_aafeaa3afb10c07bd282";
export const url=new URL("../icons/media/audio-devices-volume/voice-selection/voice-selection-fill.svg?v=175ca6f8695e16a2809acb9d690d95a452e5b6edb27b3c42c70a700a8f663f68",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
