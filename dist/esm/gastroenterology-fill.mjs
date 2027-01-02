export const name="gastroenterology-fill";
export const id="dl_b665ebf0ca8526558349";
export const url=new URL("../icons/health-medical/anatomy-specialties/gastroenterology/gastroenterology-fill.svg?v=31e64a2c05e1ed12e960bc2e69600c509c50beaa452d712d6e7f0944921bdefa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
