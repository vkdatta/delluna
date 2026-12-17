export const name="calendar-duotone";
export const id="dl_a782051958c1450f9969";
export const url=new URL("../icons/time/calendar-events/calendar/calendar-duotone.svg?v=e01b6303beb8d1d8a77b36087ab663bb3f6591fbc7256fda281406ed3bc9b5e1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
