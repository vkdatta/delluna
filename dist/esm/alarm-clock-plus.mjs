export const name="alarm-clock-plus";
export const id="dl_82431a13d5b64b91b2d3";
export const url=new URL("../icons/time/clocks-timers/alarm-clock-plus/alarm-clock-plus.svg?v=7bb7cb9a34645f6f425f957e585ed8a47436d3f23d0f17a68fb2af273f4c863b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
