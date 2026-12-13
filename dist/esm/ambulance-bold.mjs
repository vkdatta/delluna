export const name="ambulance-bold";
export const id="dl_7bb8ad2abeb242f9ad01";
export const url=new URL("../icons/health-medical/medical-care/ambulance/ambulance-bold.svg?v=edddae3913dd41c044b6c9f2a2c09c2b4e35dc62629c13062d7a29b9e1dbabfb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
