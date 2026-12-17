export const name="calendar-x-bold";
export const id="dl_be3beb72f1eb4fdf84d1";
export const url=new URL("../icons/time/calendar-events/calendar-x/calendar-x-bold.svg?v=2ce6876aa6003b197f575c06749b0827b4a72da7234f0fe8b1a9a52941a58e68",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
