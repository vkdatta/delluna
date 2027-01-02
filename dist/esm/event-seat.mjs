export const name="event-seat";
export const id="dl_63084ca3231a1b9562ae";
export const url=new URL("../icons/time/calendar-events/event-seat/event-seat.svg?v=a9db64ff4026d691f32b11a7f835337becd095586024611460f4f4bc788bc5d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
