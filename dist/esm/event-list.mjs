export const name="event-list";
export const id="dl_de2df5fd4725d5579372";
export const url=new URL("../icons/time/calendar-events/event-list/event-list.svg?v=c2a6affd60f409e2388b96c8168c6eaf52019538d3afba9386c39a51f74744ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
