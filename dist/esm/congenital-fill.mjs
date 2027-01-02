export const name="congenital-fill";
export const id="dl_01c75e4aae0423a23c4c";
export const url=new URL("../icons/health-medical/anatomy-specialties/congenital/congenital-fill.svg?v=a8ddd66fe4d114ec681a036fea9511f479fec9b8785f8011be6dfbf3e704a80c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
