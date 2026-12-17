export const name="monitor-play-fill";
export const id="dl_9127d837f51b4f5f9c31";
export const url=new URL("../icons/devices/computers/monitor-play/monitor-play-fill.svg?v=7acf550e0b8590e049ef3952657612e11c883469e4ba3ff89c7a13979a6afe56",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
