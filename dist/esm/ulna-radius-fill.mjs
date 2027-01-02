export const name="ulna-radius-fill";
export const id="dl_84e01a1e367fab5cb373";
export const url=new URL("../icons/health-medical/anatomy-specialties/ulna-radius/ulna-radius-fill.svg?v=ebf8837beffc4fae7eb1192d4aa579d4353826805b48e2a53535c07c2fd4178e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
