export const name="early-on-fill";
export const id="dl_bb0f8d689bd88d810070";
export const url=new URL("../icons/time/clocks-timers/early-on/early-on-fill.svg?v=33f6b3ee2a9f72ecf354691b566f91a73e1175f1e022112bc76eef78519912c9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
