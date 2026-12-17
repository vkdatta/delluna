export const name="calendar-blank";
export const id="dl_4d9fce0261394a8e8ee9";
export const url=new URL("../icons/time/calendar-events/calendar-blank/calendar-blank.svg?v=6268583ae0ea04e93fd24f1e70d47a8e8d79c88fc304af397b95b318980215d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
