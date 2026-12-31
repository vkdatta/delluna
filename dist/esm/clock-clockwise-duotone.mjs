export const name="clock-clockwise-duotone";
export const id="dl_abd12597e99d419d8369";
export const url=new URL("../icons/time/clocks-timers/clock-clockwise/clock-clockwise-duotone.svg?v=4a318204648fdb52164068c73de0b6e9ac4ccf25df32d60c7a0bdcb198577f01",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
