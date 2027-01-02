export const name="timer-5-fill";
export const id="dl_41e77421725cef40b437";
export const url=new URL("../icons/time/clocks-timers/timer-5/timer-5-fill.svg?v=d10dff9e1b6e9deb4512f11b6507ad4de1f24432d0aac2eed46ccc8d7a93d18e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
