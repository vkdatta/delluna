export const name="hearing-aid-fill";
export const id="dl_6b6f30ab15ad234c5e20";
export const url=new URL("../icons/media/audio-devices-volume/hearing-aid/hearing-aid-fill.svg?v=8f12583b80262ffb682ac0c5c441339f8b23c96ed50bc7eebd9fcc18df9645eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
