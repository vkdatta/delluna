export const name="reminder-fill";
export const id="dl_ec800a3fb44f87eeccf6";
export const url=new URL("../icons/time/calendar-events/reminder/reminder-fill.svg?v=1de9ca2a6f7b2570129fa07d9a5be047c13f4d6d927da6b279b083c33b79cebd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
