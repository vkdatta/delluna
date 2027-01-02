export const name="clock-loader-40-fill";
export const id="dl_486a145881d8e70d9165";
export const url=new URL("../icons/time/clocks-timers/clock-loader-40/clock-loader-40-fill.svg?v=1e685371c64e209aaf6e389ea712f406e20c1f5c900bdee8c895621d04232865",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
