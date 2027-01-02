export const name="dentistry";
export const id="dl_596a033c7ab5a7a73bbd";
export const url=new URL("../icons/health-medical/medical-care/dentistry/dentistry.svg?v=42353ec550ec16bc44b567ecb0138da395c10f84c35ad5d7866d2ea9a1bd017d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
