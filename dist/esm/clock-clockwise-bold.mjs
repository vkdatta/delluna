export const name="clock-clockwise-bold";
export const id="dl_a0ed055108234692a13a";
export const url=new URL("../icons/time/clocks-timers/clock-clockwise/clock-clockwise-bold.svg?v=a1492d519a56ef8990f74bd76e678034c5b9ff79b4594ba1e47cb44bd6a4d54a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
