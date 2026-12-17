export const name="calendar-check";
export const id="dl_fdf3cddc1782485f8ec3";
export const url=new URL("../icons/time/calendar-events/calendar-check/calendar-check.svg?v=9831834396bea100c346b11b8b9087665499a95162d91e56733b7ebb499ae4a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
