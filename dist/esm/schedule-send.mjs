export const name="schedule-send";
export const id="dl_57027c6a2e6a87be1f1f";
export const url=new URL("../icons/time/clocks-timers/schedule-send/schedule-send.svg?v=9a82cadacd510740473b6907f66aab0c216c34775e8e8d38a8c1c5ca4ea39652",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
