export const name="other-admission";
export const id="dl_32a1689ae193020d8988";
export const url=new URL("../icons/health-medical/medical-care/other-admission/other-admission.svg?v=a88f61c3451cc2b753e643bcd4333ea7e2c00b37433acedf56e74fa713459ebb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
