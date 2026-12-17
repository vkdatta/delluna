export const name="identification-badge-duotone";
export const id="dl_57dbb77c478d498a9ce9";
export const url=new URL("../icons/people/users-accounts/identification-badge/identification-badge-duotone.svg?v=241e6d5808758ddfd480a9588f71e6991f4ee224dcf4da5ff01c403e760da0e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
