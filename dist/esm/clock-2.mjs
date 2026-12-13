export const name="clock-2";
export const id="dl_cc4ad29881cc40d89132";
export const url=new URL("../icons/time/clocks-timers/clock-2/clock-2.svg?v=c369b206d7937866bcecdefdc145ab788f3bdb2e4c1ac7e2cb7e70d6342c7a71",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
