export const name="pediatrics";
export const id="dl_4eae141d51e49b03fd0c";
export const url=new URL("../icons/health-medical/anatomy-specialties/pediatrics/pediatrics.svg?v=168a814165e02aa04921b00542145326d38bcf0aa76634c2d08a9774f562ab4b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
