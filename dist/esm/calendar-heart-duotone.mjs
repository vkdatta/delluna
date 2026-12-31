export const name="calendar-heart-duotone";
export const id="dl_934962d7985545649b63";
export const url=new URL("../icons/time/calendar-events/calendar-heart/calendar-heart-duotone.svg?v=07f5c4b1a50174a8e7e6322ecae3f85e02e2c14be8f7853fbc4134d80b5240d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
