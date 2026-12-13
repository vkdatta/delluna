export const name="cloud-warning-duotone";
export const id="dl_a817e2ee20ca4751aebc";
export const url=new URL("../icons/files-storage/cloud/cloud-warning/cloud-warning-duotone.svg?v=a3242b3bf00f30a1746893a18591aecd88ff1d8a7191ceeb4c220a0537a3c163",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
