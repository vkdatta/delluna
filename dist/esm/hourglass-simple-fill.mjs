export const name="hourglass-simple-fill";
export const id="dl_a13a911f97dc47aba9f0";
export const url=new URL("../icons/time/clocks-timers/hourglass-simple/hourglass-simple-fill.svg?v=6bf350758e08ccacf2ef24462df8adc0a20dfb40bbf3418a1adefd1573614b52",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
