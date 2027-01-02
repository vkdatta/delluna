export const name="calendar-view-month";
export const id="dl_bcc1c910350bbdcbfa7c";
export const url=new URL("../icons/time/calendar-events/calendar-view-month/calendar-view-month.svg?v=521a887bc458835718b88d1b922df5bfe88b89237a5a63fc22ef9d4ecb2ad538",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
