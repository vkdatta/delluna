export const name="prescription-light";
export const id="dl_d8483d69400946ad96c7";
export const url=new URL("../icons/health-medical/medical-care/prescription/prescription-light.svg?v=0d83063351f45abc92dc659983ef1c838d0757725d43d739694b2592f6e70ded",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
