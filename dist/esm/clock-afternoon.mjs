export const name="clock-afternoon";
export const id="dl_ff893ca59bc94bf38f33";
export const url=new URL("../icons/time/clocks-timers/clock-afternoon/clock-afternoon.svg?v=e37d4b74b6c7b3c6def2597be2823a78d21b4f90b405b8ffb378181210c7dc9e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
