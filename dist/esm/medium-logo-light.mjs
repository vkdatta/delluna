export const name="medium-logo-light";
export const id="dl_3f5e5294a00d438d8c69";
export const url=new URL("../icons/brands/logos/medium-logo/medium-logo-light.svg?v=06b662661fcb15752185400fa4257a77a5c040de4a9410fc75b2580c21b70cfd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
