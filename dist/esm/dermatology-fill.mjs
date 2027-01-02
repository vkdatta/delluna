export const name="dermatology-fill";
export const id="dl_acd88474c136eb6c9987";
export const url=new URL("../icons/health-medical/anatomy-specialties/dermatology/dermatology-fill.svg?v=a5f27671433a59c75aeacb8e50cac799c71d6d2de55c0419624dc1e9e9851d35",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
