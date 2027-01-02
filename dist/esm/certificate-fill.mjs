export const name="certificate-fill";
export const id="dl_22d5a671d94d483eaa55";
export const url=new URL("../icons/education-work/legal-approval/certificate/certificate-fill.svg?v=fe09ec82e8b6ccd50e05e4e90355bc629c7c8183ee1b07ccac14b19a77bb7c82",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
