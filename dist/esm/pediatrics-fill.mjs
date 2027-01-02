export const name="pediatrics-fill";
export const id="dl_83796502dc66605f31a7";
export const url=new URL("../icons/health-medical/anatomy-specialties/pediatrics/pediatrics-fill.svg?v=c7bbeecdd1be1f57cefc8c8fca067505969afe454ddb71efc3252468a83e0cf8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
