export const name="guardian-fill";
export const id="dl_4609f029b62ad03790cb";
export const url=new URL("../icons/security/shields-protection/guardian/guardian-fill.svg?v=bb54ffcceb37fd95221cdc40aaf6344aa90f49f5f5dea00690a8bfc491cd9978",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
