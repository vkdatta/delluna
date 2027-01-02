export const name="hearing-aid-left-fill";
export const id="dl_2bc39a3be8276df257ac";
export const url=new URL("../icons/media/audio-devices-volume/hearing-aid-left/hearing-aid-left-fill.svg?v=bad511ad501219fce71521e6bb723775c776c60a4faa8eb01c7c3a8760e91613",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
