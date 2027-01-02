export const name="pulmonology";
export const id="dl_0cdd3c83204072da7943";
export const url=new URL("../icons/health-medical/medical-care/pulmonology/pulmonology.svg?v=ea6e9df891778bb93176ffab8f143f09f050204724f0ca211e8a4cf7264846a4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
