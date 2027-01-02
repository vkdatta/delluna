export const name="oncology-fill";
export const id="dl_cd02a6ebeed4776309ac";
export const url=new URL("../icons/health-medical/anatomy-specialties/oncology/oncology-fill.svg?v=5e67961a6c07d8ea91c6758cf35ebbd36f4406660a09dd8f4e5652555bc183cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
