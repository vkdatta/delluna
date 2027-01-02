export const name="rheumatology";
export const id="dl_1b55881c087fe7936966";
export const url=new URL("../icons/health-medical/anatomy-specialties/rheumatology/rheumatology.svg?v=5061b53b3daa267a4e83f5859a365ef43b0df9e32cd45cee74af5ccb65a80100",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
