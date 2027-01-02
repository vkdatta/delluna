export const name="event-seat-fill";
export const id="dl_9d4bf6c810794236c05d";
export const url=new URL("../icons/time/calendar-events/event-seat/event-seat-fill.svg?v=358c8705cac112f65e87b93cab47887003c4e2c9b8f24a2e46820a8ee611b567",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
