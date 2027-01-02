export const name="event-fill";
export const id="dl_11638c12e6e49463eb7c";
export const url=new URL("../icons/time/calendar-events/event/event-fill.svg?v=4013832550a55201eacedd9c5af85376eaa5350d36083add8a5542024a11c43f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
