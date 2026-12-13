export const name="eject";
export const id="dl_44026a552c034924a409";
export const url=new URL("../icons/media/playback-controls/eject/eject.svg?v=0b30f32c383ebee55847a4355c3d1da69d3bc4b6bb6f44518ede5dcab623201c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
