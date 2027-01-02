export const name="calendar-meal-2-fill";
export const id="dl_84ac513825057d988b4f";
export const url=new URL("../icons/time/calendar-events/calendar-meal-2/calendar-meal-2-fill.svg?v=d3c1bc9ea2b8623780edbc8cdf8f36ccad1ee0bc3df4fbef034941fe43bb5fed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
