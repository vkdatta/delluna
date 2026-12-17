export const name="calendar-check-duotone";
export const id="dl_785b065a6ade40289384";
export const url=new URL("../icons/time/calendar-events/calendar-check/calendar-check-duotone.svg?v=59b8664b99b6c926c4714f69aff0432a0a4315f67d89c7502634f641a85d410b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
