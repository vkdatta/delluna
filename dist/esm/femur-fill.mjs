export const name="femur-fill";
export const id="dl_2b7be5ec2c525f60895d";
export const url=new URL("../icons/health-medical/anatomy-specialties/femur/femur-fill.svg?v=549aba56c275e603de58be846d9aced281bf1be7371ae81ec04026bf02a4accc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
