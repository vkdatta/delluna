export const name="alarm-clock-check";
export const id="dl_c538862e046d4a798091";
export const url=new URL("../icons/time/clocks-timers/alarm-clock-check/alarm-clock-check.svg?v=3e7a2e373ff8eb567352c3e22584333f6ec47eb567e1da2cf8918bfe4cba9f6b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
