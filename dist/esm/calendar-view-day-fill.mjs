export const name="calendar-view-day-fill";
export const id="dl_577b517fd619b73bba2a";
export const url=new URL("../icons/time/calendar-events/calendar-view-day/calendar-view-day-fill.svg?v=51c2108aa32e1ac9feba909e6f78e14ee0a93514ef59fb52b808af3119bf8051",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
