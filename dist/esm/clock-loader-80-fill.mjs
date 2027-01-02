export const name="clock-loader-80-fill";
export const id="dl_eaf3781d42f25e8025ab";
export const url=new URL("../icons/time/clocks-timers/clock-loader-80/clock-loader-80-fill.svg?v=8dc0a37eac5729230b74a76e0e2557ad4d8f5d3f3b532e2727aa213582cd1b32",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
