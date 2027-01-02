export const name="health-and-safety";
export const id="dl_f3fda387c3071cb5c3bb";
export const url=new URL("../icons/health-medical/medical-care/health-and-safety/health-and-safety.svg?v=e489fdf37a0aab092d398d8f48a83deb1e599ab44dc7e9bcbef42dd62f10de20",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
