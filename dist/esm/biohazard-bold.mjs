export const name="biohazard-bold";
export const id="dl_3bb60b1754604381ae5c";
export const url=new URL("../icons/health-medical/medical-care/biohazard/biohazard-bold.svg?v=41c6db0133fffd6ba68e1478f4fa6efdf8f3d3ea1a3d952b69898d57ef6de0d2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
