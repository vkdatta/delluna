export const name="activity-zone";
export const id="dl_b9c2e3b125a5b79e8eed";
export const url=new URL("../icons/health-medical/fitness-wellness/activity-zone/activity-zone.svg?v=7c600fdaf393cf55148fffdc316fb50da7eee57bf1ce9f4a34d02ce9b4c7a302",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
