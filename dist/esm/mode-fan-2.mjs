export const name="mode-fan-2";
export const id="dl_691c74391adfac9abc96";
export const url=new URL("../icons/smart-home/climate-hvac/mode-fan-2/mode-fan-2.svg?v=0cb57b0cd0656832bb2d9d24be186bf80826a74a7101817170dd299dc5537db3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
