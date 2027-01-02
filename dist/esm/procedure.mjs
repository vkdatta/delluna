export const name="procedure";
export const id="dl_fe084838114ba8b68674";
export const url=new URL("../icons/health-medical/medical-care/procedure/procedure.svg?v=921fb89100c9a0acc0ba178734807e1041b3fedaae4d422a3ee87444f187241e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
