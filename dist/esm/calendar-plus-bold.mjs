export const name="calendar-plus-bold";
export const id="dl_56a20235b9214ba7b947";
export const url=new URL("../icons/time/calendar-events/calendar-plus/calendar-plus-bold.svg?v=f4a837a90186c81006d9a0481267e3bf587192cb34fb64e243c2da38279f28d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
