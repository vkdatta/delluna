export const name="clock-loader-60-fill";
export const id="dl_3a07bf253b74a8548951";
export const url=new URL("../icons/time/clocks-timers/clock-loader-60/clock-loader-60-fill.svg?v=e8b2376573ec2f57283f2b4be87c96cd391f9e6fd955a93e7ff5cf40ab293e05",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
