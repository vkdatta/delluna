export const name="mode_heat_off";
export const id="dl_7fd129b5b7ac2c85314e";
export const url=new URL("../icons/smart-home/climate-hvac/mode_heat_off/mode_heat_off.svg?v=48ebdf6aa5830ac447f4e70276918e1cb0095b55b414d949d4188378dda24b1f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
