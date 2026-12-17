export const name="calendar";
export const id="dl_90035d3df5ba4a14805c";
export const url=new URL("../icons/time/calendar-events/calendar/calendar.svg?v=5ba82fb292410af9802b99b4601bc0159d909c860e6aa2c70d0f08f441f77785",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
