export const name="mask-happy";
export const id="dl_f3d593dc090848e7b210";
export const url=new URL("../icons/health-medical/medical-care/mask-happy/mask-happy.svg?v=6fd71d54e28e2e9205c6d62e7cd3c6f887592b1afaa97c25e215a25259b562c0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
