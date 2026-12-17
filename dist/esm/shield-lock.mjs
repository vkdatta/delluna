export const name="shield-lock";
export const id="dl_8e5b2c1c96de4dc5b0ff";
export const url=new URL("../icons/security/shields-protection/shield-lock/shield-lock.svg?v=f896c0ef3471b0b644561b2f343c3ff573f6a60dd0052ac66367005ba8f0eaf3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
