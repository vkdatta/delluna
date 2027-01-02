export const name="surgical-fill";
export const id="dl_6aec20806d1d0c2ed561";
export const url=new URL("../icons/health-medical/medical-care/surgical/surgical-fill.svg?v=521c251b14feabc5ae61741f3ea24aba0a3ccc99509b9510d7cc8df173175f65",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
