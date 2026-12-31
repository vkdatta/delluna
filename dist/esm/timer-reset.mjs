export const name="timer-reset";
export const id="dl_8034a58b3095446dad68";
export const url=new URL("../icons/time/clocks-timers/timer-reset/timer-reset.svg?v=8c238b3b515c99434160260b6a6920cdda18377a0f7da35a7e09cd8a5a4941bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
