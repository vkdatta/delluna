export const name="dentistry-fill";
export const id="dl_be64db941dcb77fe17ae";
export const url=new URL("../icons/health-medical/medical-care/dentistry/dentistry-fill.svg?v=63862788bc206e51b68a36d9a3f82f0e00977a7dbdaf4d200843c926b2ee6a65",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
