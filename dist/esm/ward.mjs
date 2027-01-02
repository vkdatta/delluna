export const name="ward";
export const id="dl_acd1dde1c4dec82c831e";
export const url=new URL("../icons/health-medical/medical-care/ward/ward.svg?v=458c6e62893487ef0fde3ca9566e7033f5dd275f9776077c87cae5dbf56a73a6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
