export const name="mode_heat_cool";
export const id="dl_f7924473f3bddecdccb3";
export const url=new URL("../icons/smart-home/climate-hvac/mode_heat_cool/mode_heat_cool.svg?v=eec3501a809b8244ef02472c5adb9c5e255af6b16b90c9fb8c53fc544732501d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
