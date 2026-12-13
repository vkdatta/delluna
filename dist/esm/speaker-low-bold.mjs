export const name="speaker-low-bold";
export const id="dl_d20eb9161bf088a75dbb";
export const url=new URL("../icons/media/audio-devices-volume/speaker-low/speaker-low-bold.svg?v=b60ada29bb53895a3055a266175316f6a102f99a10730afc61bff9acd5bff5eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
