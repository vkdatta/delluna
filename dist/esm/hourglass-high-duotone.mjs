export const name="hourglass-high-duotone";
export const id="dl_780cac8bfc0248308c7c";
export const url=new URL("../icons/time/clocks-timers/hourglass-high/hourglass-high-duotone.svg?v=9143066630ad3b75c66944e01c929398359a5fd55a8b25f6d819d33c3208a27d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
