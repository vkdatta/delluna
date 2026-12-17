export const name="clock-clockwise-thin";
export const id="dl_85a5a37e7b0c498eb946";
export const url=new URL("../icons/time/clocks-timers/clock-clockwise/clock-clockwise-thin.svg?v=03498d4fb79e83933e86ba121f36458995497e9c8eecc0050d7c8548161ffcf1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
