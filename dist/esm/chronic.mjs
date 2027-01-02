export const name="chronic";
export const id="dl_2a16bb2bd405e4ee6f11";
export const url=new URL("../icons/health-medical/fitness-wellness/chronic/chronic.svg?v=381a0db9576c71a5496b709314dfbc5c141e28441beef70529d8f35a2b37f306",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
