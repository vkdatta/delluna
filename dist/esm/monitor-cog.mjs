export const name="monitor-cog";
export const id="dl_b1bd943b15d04bc1b212";
export const url=new URL("../icons/devices/computers/monitor-cog/monitor-cog.svg?v=aa71755bf403c9257f600ff05b3536c5194beefc98462c5094c4a0cf32126202",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
