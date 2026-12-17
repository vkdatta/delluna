export const name="clock-countdown-duotone";
export const id="dl_89c7f9acaa7e4edead1e";
export const url=new URL("../icons/time/clocks-timers/clock-countdown/clock-countdown-duotone.svg?v=33f740bbecdf546b9ab0508060a33b8618231d2defe30aba957d712e3790c0ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
