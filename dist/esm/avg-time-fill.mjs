export const name="avg-time-fill";
export const id="dl_aad226ec21d914e6a493";
export const url=new URL("../icons/time/clocks-timers/avg-time/avg-time-fill.svg?v=d7f6e19954cbcc212b691c8a29d83bdb3daa273eccd95c9a16397c4597bad1fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
