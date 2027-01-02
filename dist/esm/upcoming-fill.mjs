export const name="upcoming-fill";
export const id="dl_4908773293c45cc40c48";
export const url=new URL("../icons/time/calendar-events/upcoming/upcoming-fill.svg?v=fa15e0e14f1e60370288005c863a5c9ad17334bed0e1828c14853571797a8ace",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
