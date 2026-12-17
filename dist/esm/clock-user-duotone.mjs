export const name="clock-user-duotone";
export const id="dl_02ab6ea441bb4ba18134";
export const url=new URL("../icons/time/clocks-timers/clock-user/clock-user-duotone.svg?v=62354969957e7fec021cce6f9684d0e16abf4fea897880b2a66b2d3629142fc9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
