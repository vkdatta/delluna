export const name="admin-meds-fill";
export const id="dl_ff1519356a4fd1b099bb";
export const url=new URL("../icons/health-medical/medical-care/admin-meds/admin-meds-fill.svg?v=704898ebe149ddabb5aedbda3f65c0025400ff0c46e908bf974915d8ec923a4b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
