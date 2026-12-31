export const name="capsule-nav";
export const id="dl_b9e9f80916cd41f89578";
export const url=new URL("../icons/health-medical/medical-care/capsule-nav/capsule-nav.svg?v=087b4820e0d8356747e27706a3e10e257ad53c9a6ef013856feadfc9c654a85c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
