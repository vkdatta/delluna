export const name="today";
export const id="dl_aee13aef375f6dd38e25";
export const url=new URL("../icons/time/calendar-events/today/today.svg?v=a20cea7f0a681f1da609099ec96468b502301bad0f9ea104f815ce6975df7700",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
