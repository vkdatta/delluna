export const name="femur-alt-fill";
export const id="dl_9da6fd723a70603416b4";
export const url=new URL("../icons/health-medical/anatomy-specialties/femur-alt/femur-alt-fill.svg?v=fe079ac1a7c3e40a9de1418446e4a4965ea10916aca4826434aa31ee252194db",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
