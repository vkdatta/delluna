export const name="calendar-minus";
export const id="dl_6706621fd30c404dbcab";
export const url=new URL("../icons/time/calendar-events/calendar-minus/calendar-minus.svg?v=0134a2a62f347efb550c813bbfa9e6e07621b41b081bbdea15735b0ff8132632",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
