export const name="ent-fill";
export const id="dl_07e67c267a27b1d154b8";
export const url=new URL("../icons/health-medical/anatomy-specialties/ent/ent-fill.svg?v=29cf74587c200313e65c5b1058031b82831568d760ff17292c959fb00d8dd928",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
