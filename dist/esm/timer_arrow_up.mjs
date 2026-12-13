export const name="timer_arrow_up";
export const id="dl_286d2fb952c38055b9b0";
export const url=new URL("../icons/time/clocks-timers/timer_arrow_up/timer_arrow_up.svg?v=f963493a97fdf8e04a9ef169988ba698f1dfd71ab1bc9803cab037016f5f062e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
