export const name="gynecology";
export const id="dl_f3d0db342b8246dda777";
export const url=new URL("../icons/health-medical/anatomy-specialties/gynecology/gynecology.svg?v=7ff3469e97f75cf1cccab08a1074b39aa53d96ca6930ffd09039d7aeb217c3f1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
