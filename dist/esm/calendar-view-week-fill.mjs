export const name="calendar-view-week-fill";
export const id="dl_af314668614774d7fc8e";
export const url=new URL("../icons/time/calendar-events/calendar-view-week/calendar-view-week-fill.svg?v=88682a9bc22c3fbe250cb3c61f437bc4400991d0495b76accda094594c61f8d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
