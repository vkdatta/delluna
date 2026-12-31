export const name="prescription";
export const id="dl_b4e361e13b6d4364827d";
export const url=new URL("../icons/health-medical/medical-care/prescription/prescription.svg?v=6213d428edb6106862c220d944ed7c2ff9919bbd83f361b3700dd452e37f7ea6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
