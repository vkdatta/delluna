export const name="heat-pump";
export const id="dl_d71b2b6ee397125216c5";
export const url=new URL("../icons/smart-home/climate-hvac/heat-pump/heat-pump.svg?v=172af91bd2317b75d7339e59b59622e285351a787107011eec0e4bd702170c75",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
