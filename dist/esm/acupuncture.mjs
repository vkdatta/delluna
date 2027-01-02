export const name="acupuncture";
export const id="dl_22ac35a93138dec83d18";
export const url=new URL("../icons/health-medical/medical-care/acupuncture/acupuncture.svg?v=e911427b34c56ffd73b556f6db57e9e2784692e9a783a02dbb14c9fb6fbce33a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
