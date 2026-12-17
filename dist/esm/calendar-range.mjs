export const name="calendar-range";
export const id="dl_1a045a4b908e4ece984d";
export const url=new URL("../icons/time/calendar-events/calendar-range/calendar-range.svg?v=fc7715c1ba2e9e7396a5a0dcda20c0d9904d5583667830df33c3834f115d2874",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
