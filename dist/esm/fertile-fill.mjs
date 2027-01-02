export const name="fertile-fill";
export const id="dl_11cd36fe16099b782a92";
export const url=new URL("../icons/health-medical/anatomy-specialties/fertile/fertile-fill.svg?v=23047c562f6f0148731d297fd2b65cc7557fda553367bfeb4ae05bee38ecff12",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
