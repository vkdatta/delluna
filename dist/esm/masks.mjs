export const name="masks";
export const id="dl_8a31fc37fb4967978338";
export const url=new URL("../icons/health-medical/medical-care/masks/masks.svg?v=8f640a440c6953efc28b42140f586d200bb627e49b81e407e637800a7a5b6ded",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
