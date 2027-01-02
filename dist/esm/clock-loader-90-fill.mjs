export const name="clock-loader-90-fill";
export const id="dl_3ea2a2f52589da49af98";
export const url=new URL("../icons/time/clocks-timers/clock-loader-90/clock-loader-90-fill.svg?v=32ef3e3d14620347de4ca5eb2abceac0701e09759ca57427adf90b083fc1b50b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
