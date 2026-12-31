export const name="clock-countdown-thin";
export const id="dl_384a5f4111354901a20f";
export const url=new URL("../icons/time/clocks-timers/clock-countdown/clock-countdown-thin.svg?v=81a6c7b50376f70bace30d77fc55461a33e87404726756b862650b8c38d881ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
