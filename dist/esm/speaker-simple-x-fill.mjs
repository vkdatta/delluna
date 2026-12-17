export const name="speaker-simple-x-fill";
export const id="dl_d138c5c480b3ca0f0606";
export const url=new URL("../icons/media/audio-devices-volume/speaker-simple-x/speaker-simple-x-fill.svg?v=b069a6036f49d7129daf045f9edcdd2e82a37bb960f08121f05d38a5ef2369e2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
