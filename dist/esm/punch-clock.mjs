export const name="punch-clock";
export const id="dl_243aab1c5f57f59169ab";
export const url=new URL("../icons/time/clocks-timers/punch-clock/punch-clock.svg?v=2fccf4fe4af524bb19bf428cd45e52436de001698413ae73913c496aa1947865",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
