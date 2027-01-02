export const name="weight-fill";
export const id="dl_afb662fdd9bac6bbf52f";
export const url=new URL("../icons/health-medical/fitness-wellness/weight/weight-fill.svg?v=62db5af4c2cf9712e6d66c1f56cf5309e9c55be4336cd8dc336f202045d70ce8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
