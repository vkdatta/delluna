export const name="deceased";
export const id="dl_41fad0fc65f94d64f695";
export const url=new URL("../icons/health-medical/medical-care/deceased/deceased.svg?v=f0199666d4bd83dc1d607dccb2c07047d99a234024f97c2ff9b0fc654b26bf19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
