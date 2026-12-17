export const name="clock-user-thin";
export const id="dl_49d97d074cca4c388838";
export const url=new URL("../icons/time/clocks-timers/clock-user/clock-user-thin.svg?v=7f985f4514f2a5883973746257ea00d9d87c45b0f3ca02dd2fc407545748c7f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
