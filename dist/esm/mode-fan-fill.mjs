export const name="mode-fan-fill";
export const id="dl_51be41f036e8546a604e";
export const url=new URL("../icons/smart-home/climate-hvac/mode-fan/mode-fan-fill.svg?v=58f263b52d75317f4202c118eb995558cef4e53f4998a8593ac02cec09fa50ec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
