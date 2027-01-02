export const name="inpatient";
export const id="dl_80b9e6583e0b1164c681";
export const url=new URL("../icons/health-medical/medical-care/inpatient/inpatient.svg?v=094d1c29a958ab341a9a518100bf4ec2e5500dced1b8fb87741da79ef7d3231d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
