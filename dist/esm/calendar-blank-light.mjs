export const name="calendar-blank-light";
export const id="dl_2f2b9cb2f6a94c938085";
export const url=new URL("../icons/time/calendar-events/calendar-blank/calendar-blank-light.svg?v=dc88216f4609e3f8fdd18f0de6b3643aefef412ac3ea5606c7e1f303ff2f16a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
