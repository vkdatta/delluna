export const name="identification-badge-bold";
export const id="dl_5afaa755a4224d60a19a";
export const url=new URL("../icons/people/users-accounts/identification-badge/identification-badge-bold.svg?v=5a38addd74ef8a9b2562cc78af2e5fd4c2c74405605347a634d98ed8ce018044",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
