export const name="ophthalmology-fill";
export const id="dl_7dd3a213538d4e85c3b5";
export const url=new URL("../icons/health-medical/anatomy-specialties/ophthalmology/ophthalmology-fill.svg?v=68567892c408a4e28b912808729a11ee0795fde0ce5663df2fff87fc5a8662dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
