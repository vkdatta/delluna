export const name="health-and-beauty-fill";
export const id="dl_d7bbdecf319211e9356c";
export const url=new URL("../icons/health-medical/medical-care/health-and-beauty/health-and-beauty-fill.svg?v=8982b67124d4e57bf152b5b8b32ca1af7b95794ab72befe75b65518097bc4f46",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
