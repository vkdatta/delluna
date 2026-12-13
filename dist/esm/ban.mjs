export const name="ban";
export const id="dl_4f8074b7682b4c2e84c0";
export const url=new URL("../icons/security/shields-protection/ban/ban.svg?v=629db48a5d71a3a7961176855fbde50da27ae8fd30e99d894d84a688e76b44a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
