export const name="flask-conical-off";
export const id="dl_667af1f6d19f45b8a6cd";
export const url=new URL("../icons/health-medical/science-lab/flask-conical-off/flask-conical-off.svg?v=781b45c1abeb24a2bef69dd38e5615ee67390f8f3528941cb91aa2560033cef0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
