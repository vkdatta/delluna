export const name="respiratory-rate-fill";
export const id="dl_e80e6080ea3889c22e73";
export const url=new URL("../icons/health-medical/medical-care/respiratory-rate/respiratory-rate-fill.svg?v=d5b7ce5428ac6d6a5757a427923cb0b2ed160ea4878e80e9f1d8f526b87ac23f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
