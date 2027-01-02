export const name="settings-remote";
export const id="dl_a8a1690d9b961f1335f6";
export const url=new URL("../icons/ui/settings/settings-remote/settings-remote.svg?v=748ab9e0845f4dc67445fca5a185868365a4024a693efc2c1dc40f88e48e7ca1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
