export const name="pacemaker";
export const id="dl_e0cd9b84e78db8ae7fe6";
export const url=new URL("../icons/health-medical/medical-care/pacemaker/pacemaker.svg?v=861430efaf0b3c32cfb009440de6e1a56d5400bae365623e40a87164afc56dea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
