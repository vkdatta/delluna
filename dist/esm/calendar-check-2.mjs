export const name="calendar-check-2";
export const id="dl_97d1532ea3534bbd8d1d";
export const url=new URL("../icons/time/calendar-events/calendar-check-2/calendar-check-2.svg?v=ac79fd47a6e6d4503233a2d0eccb99185779e187f8a60282f8d7166cff5b61b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
