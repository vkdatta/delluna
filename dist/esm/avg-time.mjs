export const name="avg-time";
export const id="dl_46f414c23ca7f43fcd5e";
export const url=new URL("../icons/time/clocks-timers/avg-time/avg-time.svg?v=64edf285338c29c505572e62b429d2028756d3212ef4f26c636b2c73b0931d9c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
