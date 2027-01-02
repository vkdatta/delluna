export const name="psychiatry";
export const id="dl_92e2432aea74be78ac6a";
export const url=new URL("../icons/health-medical/anatomy-specialties/psychiatry/psychiatry.svg?v=e8a3f6cc70e5fba232eb1985ff20186a01113d0270c2fbe9de56618ae0dd023a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
