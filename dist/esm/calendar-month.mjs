export const name="calendar-month";
export const id="dl_330a86bd5a64a74d3b8b";
export const url=new URL("../icons/time/calendar-events/calendar-month/calendar-month.svg?v=9bb57747213cf403a7bafa706d3eab57f21ca381bef910737457836b6d2af20a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
