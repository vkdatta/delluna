export const name="help_clinic-fill";
export const id="dl_eac9faeedf45e017048e";
export const url=new URL("../icons/health-medical/medical-care/help_clinic/help_clinic-fill.svg?v=8420801c53c49044f5885bf393ef1120285a269edfbe52d4acdb7d78cff02863",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
