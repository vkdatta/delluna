export const name="sauna";
export const id="dl_e121cbbf7d0ae46a69c1";
export const url=new URL("../icons/health-medical/fitness-wellness/sauna/sauna.svg?v=8e6d7d3828fe2e7a3149ec2e92ce1564899e6ee92ad73e0ed34fffd7cb4faa72",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
