export const name="radiology-fill";
export const id="dl_c6b3d82fc4afd50aaf35";
export const url=new URL("../icons/health-medical/medical-care/radiology/radiology-fill.svg?v=44749e42e6e4689bc3ab85e1b65541bb448519ce112812258159d57cbf18f6a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
