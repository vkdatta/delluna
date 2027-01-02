export const name="tibia-fill";
export const id="dl_34faf4b3bc921b2dc663";
export const url=new URL("../icons/health-medical/anatomy-specialties/tibia/tibia-fill.svg?v=2c2f1ecdf80c6b5b2a6b9e7e0ef5bf1cb44110c5dcf030eadd5ccf9c8223e201",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
