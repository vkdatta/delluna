export const name="spatial-speaker-fill";
export const id="dl_4009493b019abb56f946";
export const url=new URL("../icons/media/audio-devices-volume/spatial-speaker/spatial-speaker-fill.svg?v=c33796fe82e809ee1a52855bfa9d4b9304964a610a7c7b210465e8851a261833",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
