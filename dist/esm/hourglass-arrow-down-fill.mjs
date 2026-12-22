export const name="hourglass-arrow-down-fill";
export const id="dl_2d8c4563b92ef1846fe5";
export const url=new URL("../icons/time/clocks-timers/hourglass-arrow-down/hourglass-arrow-down-fill.svg?v=16cecfd78d347b447994189d0f9107e5a9099013f9962aca9ee1dc1733a3a959",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
