export const name="height-fill";
export const id="dl_e9a4796572fc867793fe";
export const url=new URL("../icons/health-medical/fitness-wellness/height/height-fill.svg?v=c5f715f948f2d599ed78e7b9c14be038edacd534a03539f55ace662255cb3d0d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
