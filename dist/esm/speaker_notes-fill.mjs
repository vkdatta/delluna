export const name="speaker_notes-fill";
export const id="dl_96aff0f133ba96cbc549";
export const url=new URL("../icons/media/audio-devices-volume/speaker_notes/speaker_notes-fill.svg?v=2601c8efb875474e512f54c19b20e12543edea9df4b9d48ffcf131af50727faf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
