export const name="gynecology-fill";
export const id="dl_db35aaf7353822ddd10f";
export const url=new URL("../icons/health-medical/anatomy-specialties/gynecology/gynecology-fill.svg?v=1bf64af8511bfa4f5afcda44790aebd77832a40d10897af487c15513c19a0d70",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
