export const name="health-and-safety-fill";
export const id="dl_298063de2a58811f8247";
export const url=new URL("../icons/health-medical/medical-care/health-and-safety/health-and-safety-fill.svg?v=f2950e92e87a997b37dc63e94d43999fdcf923642aceef4c0eb670fe5589e172",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
