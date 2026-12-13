export const name="clock-4";
export const id="dl_f90b8976ca1540b8bf3f";
export const url=new URL("../icons/time/clocks-timers/clock-4/clock-4.svg?v=6d7a9e253ad7014c3318f62278f8251e8c7dbb60bd00be174953689e59c65bf0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
