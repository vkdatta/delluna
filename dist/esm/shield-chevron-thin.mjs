export const name="shield-chevron-thin";
export const id="dl_78ef34fca56a804f0114";
export const url=new URL("../icons/security/shields-protection/shield-chevron/shield-chevron-thin.svg?v=df7e3ca6d20d508f5f205f6b217cc195edd2c236c0e603c3da0c7a76dc3b996b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
