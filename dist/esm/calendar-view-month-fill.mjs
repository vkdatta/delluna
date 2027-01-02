export const name="calendar-view-month-fill";
export const id="dl_9ccc8781a4676de2ea0b";
export const url=new URL("../icons/time/calendar-events/calendar-view-month/calendar-view-month-fill.svg?v=b5bbf38a6bc35ac07e55b0365dc806fa95f779548626cd538363bc4ad40de0d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
