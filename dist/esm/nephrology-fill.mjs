export const name="nephrology-fill";
export const id="dl_97723b1fe0b8336e7e96";
export const url=new URL("../icons/health-medical/anatomy-specialties/nephrology/nephrology-fill.svg?v=b7a974ddf17fddb9b3cedd4239109c42932fa0f2b7cc804fdffce07f225d294c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
