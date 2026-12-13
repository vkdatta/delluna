export const name="outpatient-fill";
export const id="dl_9d16b765db7b05a2acbf";
export const url=new URL("../icons/health-medical/medical-care/outpatient/outpatient-fill.svg?v=3eae765a23e05572d5a58800edf23744b5ce03b1c0d6dafef449b480add47c47",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
