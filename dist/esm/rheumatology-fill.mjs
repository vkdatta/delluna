export const name="rheumatology-fill";
export const id="dl_54bdcdd0bcab171e8df0";
export const url=new URL("../icons/health-medical/anatomy-specialties/rheumatology/rheumatology-fill.svg?v=fb164439335b40a68be207b16959de1803035203d25d2eba131da124b3aacbf1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
