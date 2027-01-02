export const name="routine-fill";
export const id="dl_204e926dd32be33f72b2";
export const url=new URL("../icons/time/clocks-timers/routine/routine-fill.svg?v=c9cd6bb147b0e3c5e18bb08650275526a8c25612b4ab8879be8f823bb824a50a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
