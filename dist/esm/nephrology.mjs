export const name="nephrology";
export const id="dl_3467b4319b2168d1977a";
export const url=new URL("../icons/health-medical/anatomy-specialties/nephrology/nephrology.svg?v=64f8a1fd4cdf76585e99a5b4dd263e32fda014627d32e3faaf0243e237581237",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
