export const name="mode-fan";
export const id="dl_4eb28a17e215fa8e9b3c";
export const url=new URL("../icons/smart-home/climate-hvac/mode-fan/mode-fan.svg?v=9e04cfd564d07fa78b86ce0b7cfd62f91736930fe6cf4137ae079bb00ee690ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
