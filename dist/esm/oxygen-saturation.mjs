export const name="oxygen-saturation";
export const id="dl_5728b137a3ac9048ca97";
export const url=new URL("../icons/health-medical/medical-care/oxygen-saturation/oxygen-saturation.svg?v=60d96f03ac4d26d9c53c7e7cb6a7a9e6384b2887d9011ce66ef76babbc5b2183",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
