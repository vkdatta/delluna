export const name="cognition-fill";
export const id="dl_4a6ebaa19e5b4841f515";
export const url=new URL("../icons/health-medical/anatomy-specialties/cognition/cognition-fill.svg?v=09390fcf683107adfeff6219b47f165226154a71d5db2312d5038c0f1361b188",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
