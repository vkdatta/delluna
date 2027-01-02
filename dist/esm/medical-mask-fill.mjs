export const name="medical-mask-fill";
export const id="dl_d3d7d574f396ee0e4f8e";
export const url=new URL("../icons/health-medical/medical-care/medical-mask/medical-mask-fill.svg?v=c62e2989aec070ef631a7a0ca4c525c8c27a9dc6b7d5c2dd429ec52d9623362c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
