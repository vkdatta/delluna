export const name="clock-countdown";
export const id="dl_a7d9cfa6f07b43db96f6";
export const url=new URL("../icons/time/clocks-timers/clock-countdown/clock-countdown.svg?v=7c244c61bd1dbecc02d89ba2aed311b9ee0b24208ec5d21c8fa38194eba7ba19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
