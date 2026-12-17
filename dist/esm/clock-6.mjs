export const name="clock-6";
export const id="dl_fccce8e2393947adb08e";
export const url=new URL("../icons/time/clocks-timers/clock-6/clock-6.svg?v=1694eaf5292636cf01b6404538c33cb5c5c73bf46e6670cf571d061777b1f747",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
