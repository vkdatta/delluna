export const name="microsoft-teams-logo-duotone";
export const id="dl_a5dfdc00a59045288165";
export const url=new URL("../icons/brands/logos/microsoft-teams-logo/microsoft-teams-logo-duotone.svg?v=7576e48ef868d997a0c579148dbe36aa6c9675a8f1c3957764064f837969864c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
