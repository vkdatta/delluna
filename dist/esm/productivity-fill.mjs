export const name="productivity-fill";
export const id="dl_751a13433150b47f32b7";
export const url=new URL("../icons/education-work/business-office/productivity/productivity-fill.svg?v=694b39bcf0bc27f22abcee217a9feb63ab477b912ed3dac787c04ca71c990d24",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
