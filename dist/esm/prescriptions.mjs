export const name="prescriptions";
export const id="dl_d8649cce7280d55730c3";
export const url=new URL("../icons/health-medical/medical-care/prescriptions/prescriptions.svg?v=b9c71e91d743eb642c25ee7226ecd793f174e08b4eb76c216300274090becd70",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
