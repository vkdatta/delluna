export const name="breastfeeding-fill";
export const id="dl_81601ae08c5d0dc0a494";
export const url=new URL("../icons/health-medical/anatomy-specialties/breastfeeding/breastfeeding-fill.svg?v=d4ff87df2ad35310f4896a93857c39a48582770f3ad6a716f48e963da7af02fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
