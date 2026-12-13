export const name="gavel-duotone";
export const id="dl_aaeea7b1e09d460aa16e";
export const url=new URL("../icons/education-work/legal-approval/gavel/gavel-duotone.svg?v=b0d53391c2ecfc90e2673ef91fd37719a4e3c007fc3c13d353538debc462524b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
