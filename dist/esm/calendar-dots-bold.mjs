export const name="calendar-dots-bold";
export const id="dl_fdc9d08564e64410946e";
export const url=new URL("../icons/time/calendar-events/calendar-dots/calendar-dots-bold.svg?v=d63b977af5aa66f2548ad99fb99610c5103fe8e6b1739669dd5761d3f3bc0ba6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
