export const name="speaker-simple-slash-fill";
export const id="dl_5f8167f9e2deb9c19da1";
export const url=new URL("../icons/media/audio-devices-volume/speaker-simple-slash/speaker-simple-slash-fill.svg?v=0811b90dc411ef71331cd2b9b6f4aae9de3d119cdf60cfac281de47fa3c68015",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
