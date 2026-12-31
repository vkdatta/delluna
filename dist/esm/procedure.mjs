export const name="procedure";
export const id="dl_fe084838114ba8b68674";
export const url=new URL("../icons/health-medical/medical-care/procedure/procedure.svg?v=a5e25287b19392ecb2a1831cee2357cef583633f641d9311c600c5bc19b86d8a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
