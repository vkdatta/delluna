export const name="surgical";
export const id="dl_1a8df9b858c5f12b7661";
export const url=new URL("../icons/health-medical/medical-care/surgical/surgical.svg?v=c51dd1076af60bd473bc247be0434845655b888dd60175ecfd714b08ce01ed9b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
