export const name="fitness-center-fill";
export const id="dl_d631ddd2940833bbe476";
export const url=new URL("../icons/health-medical/fitness-wellness/fitness-center/fitness-center-fill.svg?v=c1c5a1e3a1134692793b185f3a26125e90c51074cb32a128b94be1f02678990d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
