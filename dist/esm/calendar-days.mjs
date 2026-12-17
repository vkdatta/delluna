export const name="calendar-days";
export const id="dl_cc58065c7d2549918471";
export const url=new URL("../icons/time/calendar-events/calendar-days/calendar-days.svg?v=3d4b78e1bfc8cf08c49c4721e5f58aaeca8edfab58a1244dcaed1bd767617f77",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
