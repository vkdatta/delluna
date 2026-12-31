export const name="enterprise";
export const id="dl_61a4116da5c6c8b25783";
export const url=new URL("../icons/education-work/business-office/enterprise/enterprise.svg?v=4aefa184a5657b1a106354e8d8157156428bd96250d87b3b7782644a3ed54ce2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
