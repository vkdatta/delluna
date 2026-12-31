export const name="queue-fill";
export const id="dl_de678065c1a74cc0befb";
export const url=new URL("../icons/media/playback-controls/queue/queue-fill.svg?v=9145f78d46c35445684d64d7507e9b1b3a756fd6de42b70dbd7e5261cb10fa54",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
