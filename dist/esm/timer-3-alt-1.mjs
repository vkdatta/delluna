export const name="timer-3-alt-1";
export const id="dl_eae4e3ba7e41e21e961f";
export const url=new URL("../icons/time/clocks-timers/timer-3-alt-1/timer-3-alt-1.svg?v=c79b759122b1f823f67712a702e70563f16b86e06f8d46d79dde14b4feb9d8ec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
