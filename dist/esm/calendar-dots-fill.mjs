export const name="calendar-dots-fill";
export const id="dl_1a561fcea7864a18b3e0";
export const url=new URL("../icons/time/calendar-events/calendar-dots/calendar-dots-fill.svg?v=7a5abb011bf3a4dab9c09986047fa9de5c32243b715818240895a2fe38fd6caa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
