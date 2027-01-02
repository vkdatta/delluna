export const name="vaccines-fill";
export const id="dl_6e945fdc6e0749a6da6c";
export const url=new URL("../icons/health-medical/medical-care/vaccines/vaccines-fill.svg?v=37aca0a92434213f9d203448e65dfb5f88b5790ce48c8718fac6bc28c62d4bac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
