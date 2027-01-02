export const name="femur-alt";
export const id="dl_d5cdb6fd172091e28d12";
export const url=new URL("../icons/health-medical/anatomy-specialties/femur-alt/femur-alt.svg?v=269cb38abc3334341f48d4e7a1a17b17a7f92c157f487395ebf1da15958b1d69",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
