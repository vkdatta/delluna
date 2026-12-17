export const name="calendar-dot-thin";
export const id="dl_ccc53fed3dbd4c438b2e";
export const url=new URL("../icons/time/calendar-events/calendar-dot/calendar-dot-thin.svg?v=dde3122550e5cd2cc94345e8264ecca99bb6a0346a8dd35330ab3e80e75ac3e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
