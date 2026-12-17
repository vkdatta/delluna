export const name="shield-cog-corner";
export const id="dl_a18e676464e24cab8da6";
export const url=new URL("../icons/security/shields-protection/shield-cog-corner/shield-cog-corner.svg?v=7091364f57c0f9060cbb2be5a53c875c6b03ba1152f65af6a5dd3714f25c5a4e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
