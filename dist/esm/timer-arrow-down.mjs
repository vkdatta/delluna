export const name="timer-arrow-down";
export const id="dl_8058a754680c5fdc5fd6";
export const url=new URL("../icons/time/clocks-timers/timer-arrow-down/timer-arrow-down.svg?v=2cf7dda54e734fc06376077a14975068f2fc7996f75d8258117c93e4c1c59162",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
