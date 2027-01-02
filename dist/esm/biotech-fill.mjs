export const name="biotech-fill";
export const id="dl_61ba7d0d65b04d0e6f68";
export const url=new URL("../icons/health-medical/science-lab/biotech/biotech-fill.svg?v=12577685f28576617586cd522134879ce7d746ac26060830d0fa9e1563ab82a3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
