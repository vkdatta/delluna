export const name="timer-pause";
export const id="dl_abf4ccce6c693f5ef2a6";
export const url=new URL("../icons/time/clocks-timers/timer-pause/timer-pause.svg?v=d8ae3c03f61de1661fcb546c0047b3c8dc299f844b8905938d4493c51ab28963",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
