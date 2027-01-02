export const name="humerus-alt-fill";
export const id="dl_e9024c84d18eb8613d24";
export const url=new URL("../icons/health-medical/anatomy-specialties/humerus-alt/humerus-alt-fill.svg?v=608ba39b06ccdb3a7a84b71de7d1c8d52ca7a31381b9f6590c6f48eb1881541f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
