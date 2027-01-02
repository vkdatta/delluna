export const name="barefoot-fill";
export const id="dl_9d2a336f90d12fe4c49c";
export const url=new URL("../icons/health-medical/fitness-wellness/barefoot/barefoot-fill.svg?v=5c790b59fb5fe75242c095be4cfd05403a1d16f32544a5a1099dc2732f034a59",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
