export const name="radiation";
export const id="dl_e9b4c4a0e61348eea44b";
export const url=new URL("../icons/health-medical/medical-care/radiation/radiation.svg?v=3ce9f8646b54a46eafaa85bec713e23d53d2eb2fe5ae0ad3df429c5f829d5ce4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
