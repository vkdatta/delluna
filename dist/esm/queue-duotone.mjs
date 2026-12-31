export const name="queue-duotone";
export const id="dl_0dd4d70765574a0fb9de";
export const url=new URL("../icons/media/playback-controls/queue/queue-duotone.svg?v=c44a454deaa71e06ef553b4eedb00cd27d5d94a76051ba7b4c1f7098ac5e30e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
