export const name="hourglass-empty-fill";
export const id="dl_bfa7962c929e4cb267a7";
export const url=new URL("../icons/time/clocks-timers/hourglass-empty/hourglass-empty-fill.svg?v=cdb55ba087415c67fa04723c8c95b58cc3da8d60978d26681d0c2421156ded22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
