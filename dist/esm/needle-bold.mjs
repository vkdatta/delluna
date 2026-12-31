export const name="needle-bold";
export const id="dl_3d07cecad2974eea9a23";
export const url=new URL("../icons/health-medical/medical-care/needle/needle-bold.svg?v=134ddeede9fbad260f4a70fc9fe302d2ee626abb3c4c3daf99168dc6da3e05b9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
