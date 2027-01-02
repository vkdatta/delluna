export const name="undereye-fill";
export const id="dl_987c4db1aa3b81af9247";
export const url=new URL("../icons/health-medical/anatomy-specialties/undereye/undereye-fill.svg?v=60f45649a4579f68a3b7893d15d7884b1ff0bc7eb0454c2a794335645a170365",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
