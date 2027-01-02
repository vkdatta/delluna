export const name="clock-countdown-fill";
export const id="dl_23ab867ef725483d9783";
export const url=new URL("../icons/time/clocks-timers/clock-countdown/clock-countdown-fill.svg?v=36179067806606d76fe476c4244514839bdf3e804c17c3efaad56d1a00a4c17d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
