export const name="alarm-clock";
export const id="dl_bd12dec1395a4d5db67d";
export const url=new URL("../icons/time/clocks-timers/alarm-clock/alarm-clock.svg?v=f668f584d249a53b32fe8a08bb3403806f7bb7e91fdc94a6b331466b9cd84c1e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
