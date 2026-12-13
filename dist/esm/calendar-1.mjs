export const name="calendar-1";
export const id="dl_9efa12189ca64c24b6f8";
export const url=new URL("../icons/time/calendar-events/calendar-1/calendar-1.svg?v=169b60364ec89a64de4e6888dafce33384c01eb93afbe7ba0f0a7fa1660038b3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
