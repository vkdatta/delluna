export const name="clock-8";
export const id="dl_824c5146837c4a228c9c";
export const url=new URL("../icons/time/clocks-timers/clock-8/clock-8.svg?v=e1aeb0f9419a01d948921f32205242744e882ccc5fe1867e2061102204c60379",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
