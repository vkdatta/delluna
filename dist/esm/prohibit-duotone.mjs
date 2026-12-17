export const name="prohibit-duotone";
export const id="dl_c766fe0281294383b803";
export const url=new URL("../icons/security/shields-protection/prohibit/prohibit-duotone.svg?v=80a405fe1329df4990017cf71b05b3f80288581f0462bf158173e7a97fc8b29a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
