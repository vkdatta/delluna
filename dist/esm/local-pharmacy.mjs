export const name="local-pharmacy";
export const id="dl_fef9983a4b1587e2285e";
export const url=new URL("../icons/health-medical/medical-care/local-pharmacy/local-pharmacy.svg?v=7fb263a2dff853c96dcb168d4b2461e0be7dd9b1c352cfaf5cac3eca2ea62251",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
