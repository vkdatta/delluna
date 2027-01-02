export const name="calendar-month";
export const id="dl_330a86bd5a64a74d3b8b";
export const url=new URL("../icons/time/calendar-events/calendar-month/calendar-month.svg?v=437a804b5ec72dd09bba10be5255becf3b1f0eb7e0aa03dd12808e8906ab04f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
