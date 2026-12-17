export const name="clock-countdown-light";
export const id="dl_5f75231314084fc28139";
export const url=new URL("../icons/time/clocks-timers/clock-countdown/clock-countdown-light.svg?v=793a58aa9d3c4dbbd0ab443974de378dc6554654ea3dbd654e302d7be054e74c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
