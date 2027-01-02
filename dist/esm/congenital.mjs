export const name="congenital";
export const id="dl_97a35963494bf229a0c5";
export const url=new URL("../icons/health-medical/anatomy-specialties/congenital/congenital.svg?v=af24f9a9705a263eee0f4e880f57ed6c5e23aae9422b304f97dea94975ba5f64",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
