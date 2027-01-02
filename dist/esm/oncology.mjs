export const name="oncology";
export const id="dl_54ea7f1908ac6d0af8ad";
export const url=new URL("../icons/health-medical/anatomy-specialties/oncology/oncology.svg?v=41053e6969e0e907cebeaa5709177a51a37a4442615a35cf59320a000c59e7db",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
