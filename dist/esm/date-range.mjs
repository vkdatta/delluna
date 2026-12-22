export const name="date-range";
export const id="dl_adee4f37170b786ac19d";
export const url=new URL("../icons/time/calendar-events/date-range/date-range.svg?v=5d74cb774c219cc494c7859237fa265e572da2a3c77af85f5b725ed516a0eaf9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
