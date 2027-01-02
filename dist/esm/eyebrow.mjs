export const name="eyebrow";
export const id="dl_23989a3e2330d0fae5bc";
export const url=new URL("../icons/health-medical/anatomy-specialties/eyebrow/eyebrow.svg?v=f3906a3c455e40d4077c3b38cf76632734c5c738b6590b16da46afaaf85d0c1d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
