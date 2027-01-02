export const name="pacemaker-fill";
export const id="dl_0a1ff20feaa3128be618";
export const url=new URL("../icons/health-medical/medical-care/pacemaker/pacemaker-fill.svg?v=c4a49c726ac258dd64734c07bb99f04c631cb9cea28a2b44da141ff8d40b486b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
