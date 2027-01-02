export const name="fitness-tracker-fill";
export const id="dl_aca4561e313e5f5fd731";
export const url=new URL("../icons/health-medical/fitness-wellness/fitness-tracker/fitness-tracker-fill.svg?v=1e9ca78d051958c141d28ee07f1281e9bff62d008ce8d14d5f36f184654645e6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
