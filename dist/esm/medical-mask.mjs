export const name="medical-mask";
export const id="dl_14e6cd1a9635699cb3eb";
export const url=new URL("../icons/health-medical/medical-care/medical-mask/medical-mask.svg?v=909fa1a339968db74a54e967028c7c7795b60463cb3bb6d326cfaede5fee814b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
