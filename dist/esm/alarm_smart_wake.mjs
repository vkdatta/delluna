export const name="alarm_smart_wake";
export const id="dl_a0edc4e21f64bfe0445c";
export const url=new URL("../icons/time/clocks-timers/alarm_smart_wake/alarm_smart_wake.svg?v=7fcd69660bf18db0625ecefadd664c7e9eeedecd983a90fb4a08d89265a64d0d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
