export const name="clock-loader-10";
export const id="dl_d961e07d4dcba780e1ab";
export const url=new URL("../icons/time/clocks-timers/clock-loader-10/clock-loader-10.svg?v=75e77727892ba009cbea535ec9e4a725bf46b679c84ca7302b36d2674856a442",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
