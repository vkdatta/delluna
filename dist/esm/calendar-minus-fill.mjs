export const name="calendar-minus-fill";
export const id="dl_6b3900127c5745b682b7";
export const url=new URL("../icons/time/calendar-events/calendar-minus/calendar-minus-fill.svg?v=d482c94ff173d1529a24fa221b9d4d255559cf05a3a1d0d4f0c51e7586129e9b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
