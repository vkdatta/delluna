export const name="mode-fan-2-fill";
export const id="dl_ad8515fd6f9428bcf349";
export const url=new URL("../icons/smart-home/climate-hvac/mode-fan-2/mode-fan-2-fill.svg?v=75dfb0400afeb87f442c769c192ce43ad03d4a3ac71d9940fad4d8a23adfc8a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
