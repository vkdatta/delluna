export const name="medical-mask";
export const id="dl_14e6cd1a9635699cb3eb";
export const url=new URL("../icons/health-medical/medical-care/medical-mask/medical-mask.svg?v=13350f17687fe2b394365d1f68427abc7e7d5cb68f96515f22668f5dcd3c859e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
