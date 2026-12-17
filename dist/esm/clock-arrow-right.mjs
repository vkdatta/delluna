export const name="clock-arrow-right";
export const id="dl_0de566338084456581ac";
export const url=new URL("../icons/time/clocks-timers/clock-arrow-right/clock-arrow-right.svg?v=d2109b61b2d71c47f8c639ca4bb539f75b81c5e61009c16938fbddca21da8473",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
