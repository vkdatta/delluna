export const name="medication-liquid";
export const id="dl_b071a1e0d3d990ae1136";
export const url=new URL("../icons/health-medical/medical-care/medication-liquid/medication-liquid.svg?v=0537311fe3afb4fe6985af37258a132694f1155106d0f8f2e54707ecd4bd7c92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
