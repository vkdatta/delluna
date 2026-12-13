export const name="replay_10-fill";
export const id="dl_4ac3e47cedbd36be88f7";
export const url=new URL("../icons/media/playback-controls/replay_10/replay_10-fill.svg?v=9f8d5c4caed027ab70b43833b450215843f9725aedb673afe4ff8e02cb955399",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
