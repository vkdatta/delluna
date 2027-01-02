export const name="calendar-month-fill";
export const id="dl_18f9312cd2bc7b18ce8e";
export const url=new URL("../icons/time/calendar-events/calendar-month/calendar-month-fill.svg?v=a6b3ca0336f43def56e046dee8082637e5a3914108b9971f789e277b63e371ea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
