export const name="clock";
export const id="dl_e7ed4c20652f4736bb6e";
export const url=new URL("../icons/time/clocks-timers/clock/clock.svg?v=6d7a9e253ad7014c3318f62278f8251e8c7dbb60bd00be174953689e59c65bf0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
