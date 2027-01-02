export const name="elevation";
export const id="dl_1d308331278aa8b0f911";
export const url=new URL("../icons/health-medical/fitness-wellness/elevation/elevation.svg?v=aa96ffec587ef20c0462f704b2d072b669e8ff53b400d39623fdc0edd7e24dd6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
