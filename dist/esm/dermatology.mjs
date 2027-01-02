export const name="dermatology";
export const id="dl_7595e1a77f8bfc33032e";
export const url=new URL("../icons/health-medical/anatomy-specialties/dermatology/dermatology.svg?v=f1ef8f2aaf91d300ead53f2db56e2f802bd9a2497d1ba559f1b64b0ab29617bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
