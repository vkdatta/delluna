export const name="clock-7";
export const id="dl_7f13a88493bf4bdba966";
export const url=new URL("../icons/time/clocks-timers/clock-7/clock-7.svg?v=6931d39e1b5472e8e7b18c78df4153f0f0e6cbc0e011deeea680ba25c619a05b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
