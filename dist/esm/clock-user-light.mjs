export const name="clock-user-light";
export const id="dl_0447629c2f264a64bb92";
export const url=new URL("../icons/time/clocks-timers/clock-user/clock-user-light.svg?v=7b929af8c56bb5160b70073001667cd89127f0fc161c1d0396d591f16ca50e70",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
