export const name="radiology";
export const id="dl_df0bc71a925af87d841c";
export const url=new URL("../icons/health-medical/medical-care/radiology/radiology.svg?v=3f200cc8e264a9fe5fde73334520a30cacb13c43adc711cde5ec91ec67ace073",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
