export const name="timer-arrow-up-fill";
export const id="dl_1f0665634d0f7cfa5f25";
export const url=new URL("../icons/time/clocks-timers/timer-arrow-up/timer-arrow-up-fill.svg?v=23a9354362bec11cf67995f1a7839e7c692afe894589a95e651a32e29842384e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
