export const name="mode-heat";
export const id="dl_e4b61b4fcdf016ecaf96";
export const url=new URL("../icons/smart-home/climate-hvac/mode-heat/mode-heat.svg?v=8b2e02b37e738339bfb65b3c6afb3e5697ff484f2ace177ab7354f1ad1334c76",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
