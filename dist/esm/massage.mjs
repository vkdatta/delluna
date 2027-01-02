export const name="massage";
export const id="dl_8ba299f082c559e35afb";
export const url=new URL("../icons/health-medical/fitness-wellness/massage/massage.svg?v=9284f95c4d6306d12d8681dd6a162fc93a59c914f767a3d17299660587396f7b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
