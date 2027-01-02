export const name="timelapse";
export const id="dl_c56d17ca085263c1d06f";
export const url=new URL("../icons/time/clocks-timers/timelapse/timelapse.svg?v=c4e694abfb8fbc49426ee6d5a228ec36c21a53fbb2a0101fefb365dc0c59ca29",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
