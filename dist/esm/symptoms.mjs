export const name="symptoms";
export const id="dl_9fc4e35a11d8e0a0bb62";
export const url=new URL("../icons/health-medical/medical-care/symptoms/symptoms.svg?v=02bc797524e0bd15b0989f34791afb837c3d6a316bce5a3ce6cfdf7a62106611",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
