export const name="height-fill";
export const id="dl_e9a4796572fc867793fe";
export const url=new URL("../icons/health-medical/fitness-wellness/height/height-fill.svg?v=905c8341bacc6fac106f449f446c3181018b0a13154f7f9bc250e64c98e2505a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
