export const name="mindfulness";
export const id="dl_ca216484633da6a2ca00";
export const url=new URL("../icons/health-medical/fitness-wellness/mindfulness/mindfulness.svg?v=2a9b3b830487639d8ac3217f7be44b8cd820c449865407c01bf00b322c4868db",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
