export const name="timer-arrow-down-fill";
export const id="dl_5f609be140c55ea5bd2c";
export const url=new URL("../icons/time/clocks-timers/timer-arrow-down/timer-arrow-down-fill.svg?v=647399770734b258d8c1d17c49dfc7fd3d3bf65b0bfa0f2ceec90ad4140d90c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
