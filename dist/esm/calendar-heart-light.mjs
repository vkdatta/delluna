export const name="calendar-heart-light";
export const id="dl_2a6763c1b7b24106bf86";
export const url=new URL("../icons/time/calendar-events/calendar-heart/calendar-heart-light.svg?v=034c950b871fc309edf280c58fa89f7516aeca73a88d7a3a245858eab1d41f72",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
