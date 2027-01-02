export const name="schedule-send-fill";
export const id="dl_0421ff24245861706165";
export const url=new URL("../icons/time/clocks-timers/schedule-send/schedule-send-fill.svg?v=697f916fba43110edb38c472174b68120ff3fe52241b841ff3bb50317f260bea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
