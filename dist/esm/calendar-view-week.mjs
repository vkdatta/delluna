export const name="calendar-view-week";
export const id="dl_d91ac2d130907f31c5ce";
export const url=new URL("../icons/time/calendar-events/calendar-view-week/calendar-view-week.svg?v=54d53b95abce62553596e0dbe9df15b010856eea7c453afbe2944eb0ce704bea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
