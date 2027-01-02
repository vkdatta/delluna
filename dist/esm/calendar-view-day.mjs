export const name="calendar-view-day";
export const id="dl_b018c4d229c06ad83868";
export const url=new URL("../icons/time/calendar-events/calendar-view-day/calendar-view-day.svg?v=ac3229828061268b8f03bb379dc14dacfd3b2c7bf579ea7c1c34690213679839",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
