export const name="timer-pause-fill";
export const id="dl_fa06ef46c56b9136e7a4";
export const url=new URL("../icons/time/clocks-timers/timer-pause/timer-pause-fill.svg?v=4e0be6a17145c3a044447c28269c2f24cb00c7393b1f9f1f65ad5821c446b3d1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
