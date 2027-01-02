export const name="history-toggle-off-fill";
export const id="dl_ef94b34f55df027c7fb7";
export const url=new URL("../icons/time/clocks-timers/history-toggle-off/history-toggle-off-fill.svg?v=75c72c825aa7b14251164a8f693c1b142ddb84056669e15e6c14cae70d508a47",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
