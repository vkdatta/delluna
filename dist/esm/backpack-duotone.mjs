export const name="backpack-duotone";
export const id="dl_53502dafab6944da8db1";
export const url=new URL("../icons/education-work/school-learning/backpack/backpack-duotone.svg?v=267ccffb2d05588b462e52b8942d40f26903ef284bafd0f3aa8c57b395759c2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
