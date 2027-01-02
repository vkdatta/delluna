export const name="humerus-alt";
export const id="dl_4c24eb8122581a39279f";
export const url=new URL("../icons/health-medical/anatomy-specialties/humerus-alt/humerus-alt.svg?v=0da881ec2f5ecade385af738e5ba092b11f8c116a7d565399696bc3d6dfcfdf9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
