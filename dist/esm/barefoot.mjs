export const name="barefoot";
export const id="dl_1af398943719f5070409";
export const url=new URL("../icons/health-medical/fitness-wellness/barefoot/barefoot.svg?v=5e3e9e6347232db3074afbf462d996d82ade5ad54ba467cd4ff391ce3b7b3b21",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
