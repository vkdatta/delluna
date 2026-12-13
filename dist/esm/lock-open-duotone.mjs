export const name="lock-open-duotone";
export const id="dl_ce473e8948ec4a9cbf94";
export const url=new URL("../icons/security/locks/lock-open/lock-open-duotone.svg?v=18fbc1c7c45b4f3a67df52c94f1ae757141d60ff4abee37b3763afba391950d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
