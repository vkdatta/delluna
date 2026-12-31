export const name="ambulance-duotone";
export const id="dl_9b9d0980b9a84559916e";
export const url=new URL("../icons/health-medical/medical-care/ambulance/ambulance-duotone.svg?v=96488e6a7ab5d38993827cb27783552e82ce15d88ec5bf0306e7e34740c892cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
