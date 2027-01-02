export const name="detector-alarm-fill";
export const id="dl_8c318663ea6376a25868";
export const url=new URL("../icons/smart-home/sensors-detectors/detector-alarm/detector-alarm-fill.svg?v=2ea4bf165a8c077320acbe3117457ca0380c2f456513ac88958502ee4ebedd5a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
