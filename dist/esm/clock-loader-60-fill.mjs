export const name="clock-loader-60-fill";
export const id="dl_3a07bf253b74a8548951";
export const url=new URL("../icons/time/clocks-timers/clock-loader-60/clock-loader-60-fill.svg?v=bef31ec3e047f73e67231e0950fab1766e39792e002414544da0f3e34fc426d1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
