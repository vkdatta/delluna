export const name="calendar-meal-fill";
export const id="dl_118c11e19c3dd085909e";
export const url=new URL("../icons/time/calendar-events/calendar-meal/calendar-meal-fill.svg?v=d6958b2c244563db8dc4df69ebd0b39cf3c30a55869c6a0087063ef0c113ca6f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
