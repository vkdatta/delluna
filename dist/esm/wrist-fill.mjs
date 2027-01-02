export const name="wrist-fill";
export const id="dl_c3e3f8fc2eeb72fef164";
export const url=new URL("../icons/health-medical/anatomy-specialties/wrist/wrist-fill.svg?v=7c651aa73e4746489e996857d2456312e2f2c58567b77faaa54f092412169b2e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
