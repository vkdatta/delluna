export const name="lab-research-fill";
export const id="dl_cb695f0dedc404d16447";
export const url=new URL("../icons/health-medical/science-lab/lab-research/lab-research-fill.svg?v=dace144b28457bf35edc766ff4bb892b3450211ce419e00ad110d385546d0f5d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
