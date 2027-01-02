export const name="ear-sound-fill";
export const id="dl_b111bd1a6bea67f95234";
export const url=new URL("../icons/media/audio-devices-volume/ear-sound/ear-sound-fill.svg?v=081d1b5c484376e975aca18a5c20d4f315ce87c73ff7d5b06c54af8812fc8865",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
