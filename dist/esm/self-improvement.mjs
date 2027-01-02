export const name="self-improvement";
export const id="dl_d29b6182ff6bcd31d165";
export const url=new URL("../icons/health-medical/fitness-wellness/self-improvement/self-improvement.svg?v=b6ed0a4c7923ad0395a59099703faa3bcb2023d0e3010f53bc3f73170c5dd8e8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
