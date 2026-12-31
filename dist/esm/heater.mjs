export const name="heater";
export const id="dl_c8ca655216804d58bbc5";
export const url=new URL("../icons/smart-home/climate-hvac/heater/heater.svg?v=b8398ce03b79b00cacefd20f286e8e92b340ba2429c0f278f3ca3f0fe68ea48e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
