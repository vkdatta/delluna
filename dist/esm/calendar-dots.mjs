export const name="calendar-dots";
export const id="dl_f5da4ba68b7d4e21b7f0";
export const url=new URL("../icons/time/calendar-events/calendar-dots/calendar-dots.svg?v=7911ba8e60afd4506bdc5fcef0549a9c1bc22c0439d1d946507116dfd8acf3d9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
