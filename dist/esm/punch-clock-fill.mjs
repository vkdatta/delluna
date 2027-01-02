export const name="punch-clock-fill";
export const id="dl_eb1b5d36298e64deab2d";
export const url=new URL("../icons/time/clocks-timers/punch-clock/punch-clock-fill.svg?v=06a33245e9f790884ab45e1936d683dc4446e13fd538ba36acb035bf9f139a36",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
