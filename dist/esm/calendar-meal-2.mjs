export const name="calendar-meal-2";
export const id="dl_89a9751ddb5147fbef06";
export const url=new URL("../icons/time/calendar-events/calendar-meal-2/calendar-meal-2.svg?v=4b0596648bb3aebeca3b326df760640ef14797e645090a190b222db2589b2ab2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
