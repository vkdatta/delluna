export const name="science";
export const id="dl_15abceccecb6b08cee62";
export const url=new URL("../icons/health-medical/science-lab/science/science.svg?v=b570afd12c6a68f521627b2abfbb80dcfc84a543d6886bac88b420bc80f2e627",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
