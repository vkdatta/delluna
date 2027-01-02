export const name="timer-arrow-down-fill";
export const id="dl_5f609be140c55ea5bd2c";
export const url=new URL("../icons/time/clocks-timers/timer-arrow-down/timer-arrow-down-fill.svg?v=6a0ca453a00a186925da413fc145ce1264714456cc9884451c8b7c2876c12ecb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
