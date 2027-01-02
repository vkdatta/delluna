export const name="schedule-fill";
export const id="dl_9782ed67c251f2a99ffd";
export const url=new URL("../icons/time/clocks-timers/schedule/schedule-fill.svg?v=4f0a99f9f1d1cea4c1e28de1e236bdbe034084f73084974c0edf617c5c656081",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
