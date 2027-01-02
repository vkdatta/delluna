export const name="propane";
export const id="dl_f2892d3840a46952222f";
export const url=new URL("../icons/smart-home/climate-hvac/propane/propane.svg?v=93573b14a03ee4332719c7f87d8bd9b37d9d860c8bbc1939106ad9337fe3bd0a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
