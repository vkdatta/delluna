export const name="diagnosis";
export const id="dl_f33ff5c0feceeecd6869";
export const url=new URL("../icons/health-medical/medical-care/diagnosis/diagnosis.svg?v=28b272c2bf4e13903c5da276324ec082e8fa3410d38ea9121589799d1fbc59a5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
