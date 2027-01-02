export const name="upcoming";
export const id="dl_07e745a75ec3c6a30daa";
export const url=new URL("../icons/time/calendar-events/upcoming/upcoming.svg?v=0456d8c1806adf1184dff1b8931710f3b1f3a6cc664c41464c57850b75b851af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
