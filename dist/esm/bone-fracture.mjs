export const name="bone-fracture";
export const id="dl_5bfeea168fca42c1a777";
export const url=new URL("../icons/health-medical/medical-care/bone-fracture/bone-fracture.svg?v=cad8cf62672df5b03fe070d3263a535787ecd6a90ad5ef329a048865bb933c0c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
