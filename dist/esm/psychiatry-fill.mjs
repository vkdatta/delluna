export const name="psychiatry-fill";
export const id="dl_3bfc3de146d07dc49711";
export const url=new URL("../icons/health-medical/anatomy-specialties/psychiatry/psychiatry-fill.svg?v=493a255d304f0a4494602692e58d0114c447536fa7ab786fd8cc822b078906b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
