export const name="timer-play-fill";
export const id="dl_ecca9477d49e09ce33a7";
export const url=new URL("../icons/time/clocks-timers/timer-play/timer-play-fill.svg?v=5cbc6903d8b29788457687ef9c84eda8543dbe8e83dd222ee56b74b78750e7d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
