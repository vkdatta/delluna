export const name="event";
export const id="dl_e69f020960f339c58b48";
export const url=new URL("../icons/time/calendar-events/event/event.svg?v=4dd42435072539aa23937a9c244da83f2a32a390b42d90f8e8fdcee6ed4d4d7f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
