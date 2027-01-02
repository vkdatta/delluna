export const name="spo2-fill";
export const id="dl_4d85d2a1eb031161f95e";
export const url=new URL("../icons/health-medical/medical-care/spo2/spo2-fill.svg?v=207c022931bc3d5903158860c268dea61e17f3aafe9454dca58629d22d67c343",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
