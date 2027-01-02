export const name="salinity";
export const id="dl_358a4dae4de3d2d9f645";
export const url=new URL("../icons/health-medical/science-lab/salinity/salinity.svg?v=d2373913b1289a47ef3efc2e385b20a9324b8a18949042ae27c254aad73d71fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
