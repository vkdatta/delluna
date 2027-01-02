export const name="vo2-max-fill";
export const id="dl_ca847e3937f56b590360";
export const url=new URL("../icons/health-medical/medical-care/vo2-max/vo2-max-fill.svg?v=7f1b8c557a6b72e539726aa138b037089696450bbc9a56e5fa05af02d11cdb87",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
