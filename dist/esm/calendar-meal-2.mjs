export const name="calendar-meal-2";
export const id="dl_89a9751ddb5147fbef06";
export const url=new URL("../icons/time/calendar-events/calendar-meal-2/calendar-meal-2.svg?v=98ae1301452c9d18e4dd87a104854914bfe6e36fcdc3dc7fe3f05af6e79c64b1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
