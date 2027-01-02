export const name="menstrual-health-fill";
export const id="dl_fe6e3735f349ae2e5147";
export const url=new URL("../icons/health-medical/medical-care/menstrual-health/menstrual-health-fill.svg?v=e817f3ffad7340a3a73b828c746e3c47dd4c921909a80871e3cbf1e5df07f2be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
