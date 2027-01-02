export const name="handyman";
export const id="dl_e490ff44160339f82f5a";
export const url=new URL("../icons/tools-energy/hand-tools/handyman/handyman.svg?v=73795f6a84b31bc36fd1bb6badc63ae46446044907c0c619f20916c16215d085",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
