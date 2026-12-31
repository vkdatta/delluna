export const name="clock-clockwise";
export const id="dl_24f54bb7a2854dbfa5ac";
export const url=new URL("../icons/time/clocks-timers/clock-clockwise/clock-clockwise.svg?v=17d7ede4a5059673fff172c488552e1dc0c8e590786102a805e65bffe5d65ca1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
