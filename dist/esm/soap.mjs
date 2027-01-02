export const name="soap";
export const id="dl_c004a1c9b7962bac3b4f";
export const url=new URL("../icons/smart-home/appliances-kitchen/soap/soap.svg?v=f94cb8395bd766ab8ab8fee0d9eb719698ca8f665f2138f51bff6b25c1f807f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
