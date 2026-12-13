export const name="ear-off";
export const id="dl_aa99a1f3252349b9a554";
export const url=new URL("../icons/media/audio-devices-volume/ear-off/ear-off.svg?v=32b7632663053d05f5745ef672e175f8630a09b92f3691e500159a372ad59441",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
