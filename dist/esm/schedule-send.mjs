export const name="schedule-send";
export const id="dl_57027c6a2e6a87be1f1f";
export const url=new URL("../icons/time/clocks-timers/schedule-send/schedule-send.svg?v=2857222b6826321eb061d1a63782fcd0dcb2f8d7853a026c12a917246d95581f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
