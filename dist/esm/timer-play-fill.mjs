export const name="timer-play-fill";
export const id="dl_ecca9477d49e09ce33a7";
export const url=new URL("../icons/time/clocks-timers/timer-play/timer-play-fill.svg?v=b4f4f60fead45a221c26ae0bd6dfadefbf0285d69d6e08b3287a806524f810c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
