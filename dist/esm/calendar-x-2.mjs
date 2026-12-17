export const name="calendar-x-2";
export const id="dl_34c8f2d159aa49d18431";
export const url=new URL("../icons/time/calendar-events/calendar-x-2/calendar-x-2.svg?v=ab15364213b3e57b2ce7871d7531204d74eee000d928966b5c6e079950f3fb57",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
