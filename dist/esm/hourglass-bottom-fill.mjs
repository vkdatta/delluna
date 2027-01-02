export const name="hourglass-bottom-fill";
export const id="dl_aace3e853d18dbeea43d";
export const url=new URL("../icons/time/clocks-timers/hourglass-bottom/hourglass-bottom-fill.svg?v=872508565a3fe0adb53613adb423cd5ffa370614c78cbef19aaf4a58c99eced5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
