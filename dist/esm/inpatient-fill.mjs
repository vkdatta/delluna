export const name="inpatient-fill";
export const id="dl_96724b216f2a259cd2d7";
export const url=new URL("../icons/health-medical/medical-care/inpatient/inpatient-fill.svg?v=43669e704cb0ee1810b8db62019a62767220960897520d5ed9bfa75b454a3d18",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
